<script setup>
// Generic report page (v1.5.17.0) — criteria form + JSON result table for the
// backend ListGenerator report endpoints (finance/student/resource/transport/
// library/inventory reports). Each report returns { data, headers, meta } and
// supports `output=export_all_excel`.
import { computed, reactive, ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import { tools } from '@/spec/tools'
import http from '@/lib/http'
import { displayValue, resolveKey } from '@/lib/helpers'

const route = useRoute()
const spec = computed(() => tools[route.meta.toolKey] || null)

const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const preReq = ref({})
const criteria = reactive({})
const rows = ref([])
const headers = ref([])
const meta = ref({})
const hasFetched = ref(false)

function humanize(s) {
  return String(s || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function normList(list) {
  if (!Array.isArray(list)) return []
  return list.map((o) => {
    if (o === null || o === undefined) return { value: '', label: '' }
    if (typeof o !== 'object') return { value: o, label: humanize(o) }
    const value = o.value ?? o.uuid ?? o.id ?? o.code ?? o.name ?? ''
    const label = o.label ?? o.name ?? o.title ?? String(value)
    return { value, label: String(label) }
  })
}

function optionsFor(f) {
  if (f.options) return normList(f.options)
  const key = f.key || f.n
  const groups = [preReq.value, preReq.value?.selects, preReq.value?.lists]
  const plural = key.endsWith('s') ? key : key + 's'
  for (const g of groups) {
    if (!g || typeof g !== 'object') continue
    for (const k of [key, plural]) {
      if (Array.isArray(g[k]) && g[k].length) return normList(g[k])
    }
  }
  return []
}

const tableHeaders = computed(() => {
  if (headers.value.length) {
    return headers.value
      .filter((h) => h.key && h.visibility !== false)
      .map((h) => ({ k: h.key, l: h.label || humanize(h.key) }))
  }
  return spec.value?.columns || []
})

async function loadPreReq() {
  if (!spec.value?.preRequisite) {
    initialized.value = true
    return
  }
  try {
    const { data } = await http.get(spec.value.preRequisite)
    preReq.value = data || {}
    for (const f of spec.value.criteria || []) {
      if (f.default !== undefined && criteria[f.n] === undefined) criteria[f.n] = f.default
    }
  } catch (e) {
    error.value = e?.response?.data?.message || 'options could not be loaded'
  }
  initialized.value = true
}

// report criteria: fixed spec fields + every option list returned by the
// report's pre-requisite endpoint becomes a select automatically (backend
// report services return exactly the lists their form needs).
const autoCriteria = computed(() => {
  if (spec.value?.dynamic === false || !spec.value) return []
  const fixedNames = new Set((spec.value.criteria || []).map((f) => f.n))
  const out = []
  for (const [key, val] of Object.entries(preReq.value || {})) {
    if (!Array.isArray(val) || !val.length) continue
    if (fixedNames.has(key) || fixedNames.has(key.replace(/([a-z\d])([A-Z])/g, '$1_$2').toLowerCase())) continue
    out.push({ n: key, l: humanize(key), t: 'select', key, multiselect: false })
  }
  return out
})

async function run(output = null) {
  error.value = ''
  const missing = []
  for (const f of spec.value.criteria || []) {
    if (f.req && (criteria[f.n] === undefined || criteria[f.n] === null || criteria[f.n] === '')) missing.push(humanize(f.n))
  }
  if (missing.length) {
    error.value = `Please select: ${missing.join(', ')}`
    return
  }
  loading.value = true
  try {
    const params = {}
    for (const f of [...(spec.value.criteria || []), ...autoCriteria.value]) {
      if (f.param === false) continue
      const v = criteria[f.n]
      if (v === undefined || v === null || v === '') continue
      params[f.param || f.n] = Array.isArray(v) ? v.join(',') : v
    }
    Object.assign(params, spec.value.extraParams || {})
    if (output) params.output = output
    const { data } = await http.get(spec.value.url, { params, responseType: output ? 'arraybuffer' : 'json' })
    if (output) {
      const blob = new Blob([data], { type: 'application/vnd.ms-excel' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${spec.value.title.replace(/\s+/g, '-').toLowerCase()}.xls`
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 60000)
      return
    }
    rows.value = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : [])
    headers.value = Array.isArray(data?.headers) ? data.headers : []
    meta.value = data?.meta || {}
    hasFetched.value = true
  } catch (e) {
    error.value = e?.response?.data?.message
      || (e?.response?.status ? `could not load (HTTP ${e.response.status})` : 'could not load')
  } finally {
    loading.value = false
  }
}

onMounted(loadPreReq)
watch(() => route.meta.toolKey, () => {
  if (route.meta.toolKey && tools[route.meta.toolKey]) {
    initialized.value = false
    error.value = ''
    rows.value = []
    headers.value = []
    hasFetched.value = false
    loadPreReq()
  }
})
</script>

<template>
  <div class="space-y-5">
    <PageHeader :title="route.meta.pageTitle || (spec ? spec.title : '')" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="true">
      <div v-if="!spec" class="text-sm text-muted-foreground">Unknown report.</div>
      <template v-else>
        <Card>
          <CardHeader>
            <CardTitle>{{ spec.title }}</CardTitle>
            <CardDescription>{{ spec.description || 'Select the criteria and generate the report.' }}</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <Alert v-if="error" variant="destructive">
              <AlertDescription>{{ error }}</AlertDescription>
            </Alert>
            <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <template v-for="f in [...(spec.criteria || []), ...autoCriteria]" :key="f.n">
                <div v-if="f.t === 'switch'" class="flex items-center gap-2 pt-1">
                  <input type="checkbox" :checked="!!criteria[f.n]" class="h-4 w-4" @change="(e) => (criteria[f.n] = e.target.checked)" />
                  <Label>{{ f.l || humanize(f.n) }}</Label>
                </div>
                <div v-else class="space-y-1.5">
                  <Label>{{ f.l || humanize(f.n) }}<span v-if="f.req" class="text-destructive"> *</span></Label>
                  <select
                    v-if="f.t === 'select' || f.t === 'multiselect' || (f.multiselect && optionsFor(f).length)"
                    v-model="criteria[f.n]"
                    :multiple="f.t === 'multiselect'"
                    class="w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm"
                    :class="f.t === 'multiselect' ? 'min-h-20' : 'h-9'"
                  >
                    <option v-if="f.t !== 'multiselect'" value="" disabled>Select {{ f.l || humanize(f.n) }}</option>
                    <option v-for="o in optionsFor(f)" :key="o.value" :value="o.value">{{ o.label }}</option>
                  </select>
                  <Input
                    v-else
                    v-model="criteria[f.n]"
                    :type="f.t === 'number' ? 'number' : (f.t === 'date' ? 'date' : 'text')"
                    :placeholder="f.placeholder || ''"
                  />
                </div>
              </template>
              <div class="flex items-end gap-2">
                <Button type="button" :disabled="loading" @click="run(null)">
                  {{ loading ? 'Loading…' : 'Generate' }}
                </Button>
                <Button v-if="rows.length" type="button" variant="outline" :disabled="loading" @click="run('export_all_excel')">
                  Export
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card v-if="hasFetched">
          <CardHeader>
            <CardTitle>{{ meta.total !== undefined ? `${meta.total} record(s)` : `${rows.length} record(s)` }}</CardTitle>
          </CardHeader>
          <CardContent class="space-y-4">
            <div v-if="!rows.length" class="py-6 text-center text-sm text-muted-foreground">
              No records found for the selected criteria.
            </div>
            <div v-else class="overflow-x-auto">
              <table class="w-full border-collapse text-sm">
                <thead>
                  <tr class="border-b bg-muted/40 text-left">
                    <th class="px-3 py-2 font-medium">#</th>
                    <th v-for="h in tableHeaders" :key="h.k" class="px-3 py-2 font-medium">{{ h.l }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, ri) in rows" :key="row.uuid || ri" class="border-b last:border-b-0 hover:bg-muted/20">
                    <td class="px-3 py-2 text-muted-foreground">{{ ri + 1 }}</td>
                    <td v-for="h in tableHeaders" :key="h.k" class="px-3 py-2">
                      {{ displayValue(resolveKey(row, h.k)) }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </template>
    </ParentTransition>
  </div>
</template>

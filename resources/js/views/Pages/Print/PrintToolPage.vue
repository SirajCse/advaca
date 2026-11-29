<script setup>
// Generic print tool page (v1.5.17.0) — criteria form whose submit opens the
// backend's rendered HTML (print blades) in a new window, downloads a file,
// or shows a success message (e.g. marksheet process). Contracts verified
// against the v5.5.3 backend (print.exam.*, print.library.book.label,
// print.academic.id-card.*, exam reports...).
import { computed, reactive, ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Checkbox } from '@/components/ui/checkbox'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import { tools } from '@/spec/tools'
import http from '@/lib/http'
import Swal from 'sweetalert2'

const route = useRoute()
const spec = computed(() => tools[route.meta.toolKey] || null)

const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const preReq = ref({})
const criteria = reactive({})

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
    // defaults from pre-requisite payloads (single exams list → preselect)
    for (const f of spec.value.criteria || []) {
      if (f.auto !== false && !criteria[f.n]) {
        const opts = optionsFor(f)
        if (f.t === 'select' && f.req && opts.length === 1) criteria[f.n] = opts[0].value
      }
    }
  } catch (e) {
    error.value = e?.response?.data?.message || 'options could not be loaded'
  }
  initialized.value = true
}

function buildParams() {
  const params = {}
  for (const f of spec.value.criteria || []) {
    if (f.param === false) continue
    const v = criteria[f.n]
    if (v === undefined || v === null || v === '') continue
    params[f.param || f.n] = v
  }
  Object.assign(params, spec.value.extraParams || {})
  return params
}

function missing() {
  const list = []
  for (const f of spec.value.criteria || []) {
    if (f.req && (criteria[f.n] === undefined || criteria[f.n] === null || criteria[f.n] === '')) list.push(humanize(f.n))
  }
  return list
}

function openHtml(html, title) {
  const w = window.open('', '_blank')
  if (!w) {
    error.value = 'The browser blocked the pop-up window — allow pop-ups to print.'
    return
  }
  w.document.open()
  w.document.write(html)
  w.document.close()
  try {
    w.document.title = title || 'Print'
  } catch { /* cross-origin safe */ }
}

async function submit() {
  error.value = ''
  const missingList = missing()
  if (missingList.length) {
    error.value = `Please select: ${missingList.join(', ')}`
    return
  }
  loading.value = true
  try {
    const params = buildParams()
    // URL templates: app/resource/book-lists/{course} -> path substitution
    let url = spec.value.url
    const pathMatch = url.match(/\{(\w+)\}/)
    if (pathMatch) {
      url = url.replace(`{${pathMatch[1]}}`, encodeURIComponent(criteria[pathMatch[1]]))
      delete params[pathMatch[1]]
    }
    if (spec.value.mode === 'message') {
      const { data } = await http.get(url, { params })
      Swal.fire({ icon: 'success', title: data?.message || 'Done', timer: 3500, showConfirmButton: false })
      return
    }
    const { data, headers } = await http.get(url, { params, responseType: 'arraybuffer' })
    const ct = String(headers?.['content-type'] || '')
    const text = ct.includes('json') ? JSON.parse(new TextDecoder().decode(data)) : null
    if (text?.message && !text?.html) {
      Swal.fire({ icon: 'success', title: text.message, timer: 3500, showConfirmButton: false })
      return
    }
    if (ct.includes('pdf')) {
      const blob = new Blob([data], { type: 'application/pdf' })
      const url = URL.createObjectURL(blob)
      window.open(url, '_blank')
      setTimeout(() => URL.revokeObjectURL(url), 60000)
      return
    }
    const html = new TextDecoder().decode(data)
    openHtml(html, spec.value.title)
  } catch (e) {
    error.value = e?.response?.data?.message
      || (e?.response?.status ? `could not generate (HTTP ${e.response.status})` : 'could not generate')
  } finally {
    loading.value = false
  }
}

onMounted(loadPreReq)
watch(() => route.meta.toolKey, () => {
  if (route.meta.toolKey && tools[route.meta.toolKey]) {
    initialized.value = false
    error.value = ''
    loadPreReq()
  }
})
</script>

<template>
  <div class="space-y-5">
    <PageHeader :title="route.meta.pageTitle || (spec ? spec.title : '')" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="true">
      <div v-if="!spec" class="text-sm text-muted-foreground">Unknown tool.</div>
      <Card v-else>
        <CardHeader>
          <CardTitle>{{ spec.title }}</CardTitle>
          <CardDescription>{{ spec.description || 'Select the criteria, then generate the printable document.' }}</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <Alert v-if="error" variant="destructive">
            <AlertDescription>{{ error }}</AlertDescription>
          </Alert>
          <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <template v-for="f in spec.criteria || []" :key="f.n">
              <div v-if="f.t === 'switch'" class="flex items-center gap-2 pt-1">
                <Checkbox :id="f.n" :checked="criteria[f.n] !== false" @update:checked="(v) => (criteria[f.n] = v)" />
                <Label :for="f.n">{{ f.l || humanize(f.n) }}</Label>
              </div>
              <div v-else class="space-y-1.5">
                <Label :for="f.n">{{ f.l || humanize(f.n) }}<span v-if="f.req" class="text-destructive"> *</span></Label>
                <select
                  v-if="f.t === 'select'"
                  :id="f.n"
                  v-model="criteria[f.n]"
                  class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm"
                >
                  <option value="" disabled>Select {{ f.l || humanize(f.n) }}</option>
                  <option v-for="o in optionsFor(f)" :key="o.value" :value="o.value">{{ o.label }}</option>
                </select>
                <Input
                  v-else
                  :id="f.n"
                  v-model="criteria[f.n]"
                  :type="f.t === 'number' ? 'number' : 'text'"
                  :placeholder="f.placeholder || (f.t === 'date' ? 'YYYY-MM-DD' : '')"
                />
              </div>
            </template>
            <div class="flex items-end">
              <Button type="button" :disabled="loading" @click="submit">
                {{ loading ? 'Generating…' : (spec.buttonLabel || (spec.mode === 'message' ? 'Run' : 'Generate & Print')) }}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </ParentTransition>
  </div>
</template>

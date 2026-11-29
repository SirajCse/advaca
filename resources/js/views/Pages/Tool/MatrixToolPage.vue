<script setup>
// Generic matrix tool page (v1.5.17.0) — the shared engine behind the
// operational pages the old app implements with a criteria form + student /
// employee table + save action: attendance marking, roll numbers, subject
// allocation, health records, batch timesheets, fee/service allocation,
// promotion, employee attendance and the exam mark/attendance/comment/
// observation entry pages. All contracts verified against the v5.5.3 backend.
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
import { displayValue } from '@/lib/helpers'

const route = useRoute()
const spec = computed(() => tools[route.meta.toolKey] || null)

const initialized = ref(false)
const loading = ref(false)
const saving = ref(false)
const loadError = ref('')
const submitError = ref('')
const criteriaError = ref('')
const preReq = ref({})
const rows = ref([])
const rowMeta = ref({})
const criteria = reactive({})
const extraValues = reactive({})
const selected = ref([])
// competency evaluation mode (per-student domain/indicator grid)
const competency = ref(null) // {domains, grades}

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

// endpoint-backed option lists (reactive so selects re-render when they land)
const lazyEndpoints = reactive({})

async function optionsFromEndpoint(f) {
  if (!f.endpoint) return []
  if (!lazyEndpoints[f.endpoint]) {
    try {
      const { data } = await http.get(f.endpoint, { params: f.endpointParams || { all: 1 } })
      const rowsX = Array.isArray(data) ? data : (data?.data || [])
      lazyEndpoints[f.endpoint] = rowsX.map((r) => ({ value: r.uuid ?? r.id, label: r.name ?? r.title ?? r.label ?? String(r.uuid ?? r.id) }))
    } catch {
      lazyEndpoints[f.endpoint] = []
    }
  }
  return lazyEndpoints[f.endpoint]
}

function optionsFor(f) {
  if (f.options) return normList(f.options)
  if (f.endpoint) return lazyEndpoints[f.endpoint] || []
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

function rowVal(row, path) {
  const parts = String(path).split('.')
  let cur = row
  for (const p of parts) {
    if (cur === null || cur === undefined) return ''
    cur = cur[p]
  }
  return cur
}

function setRowVal(row, path, val) {
  const parts = String(path).split('.')
  let cur = row
  for (let i = 0; i < parts.length - 1; i += 1) {
    if (cur[parts[i]] === undefined || cur[parts[i]] === null) cur[parts[i]] = {}
    cur = cur[parts[i]]
  }
  cur[parts[parts.length - 1]] = val
}

const assessments = computed(() => {
  const a = rowMeta.value?.assessments || rowMeta.value?.parameters || []
  return Array.isArray(a) ? a : []
})

function markOf(row, code, field = 'obtained_mark') {
  const marks = row.marks || []
  const found = marks.find((m) => m.code === code)
  if (!found) return ''
  return found[field] ?? ''
}

function setMarkOf(row, code, value, field = 'obtained_mark') {
  if (!Array.isArray(row.marks)) row.marks = []
  let found = row.marks.find((m) => m.code === code)
  if (!found) {
    found = { code }
    row.marks.push(found)
  }
  found[field] = value
}

async function loadPreReq() {
  if (!spec.value?.preRequisite) return
  try {
    const { data } = await http.get(spec.value.preRequisite)
    preReq.value = data || {}
    for (const f of spec.value.criteria || []) {
      if (f.default !== undefined && criteria[f.n] === undefined) criteria[f.n] = f.default
      if (f.t === 'date' && criteria[f.n] === undefined) criteria[f.n] = new Date().toISOString().slice(0, 10)
      if (f.n === 'method' && !criteria.method && Array.isArray(data?.methods) && data.methods.length) {
        criteria.method = data.methods[0].value
      }
    }
  } catch (e) {
    loadError.value = e?.response?.data?.message || 'options could not be loaded'
  }
  // lazy-load endpoint-backed criteria option lists
  for (const f of spec.value.criteria || []) {
    if (f.endpoint) await optionsFromEndpoint(f)
  }
}

function missingCriteria() {
  const missing = []
  for (const f of spec.value.criteria || []) {
    if (f.req && (criteria[f.n] === undefined || criteria[f.n] === null || criteria[f.n] === '')) missing.push(humanize(f.n))
  }
  return missing
}

async function fetchRows() {
  submitError.value = ''
  criteriaError.value = ''
  loadError.value = ''
  const missing = missingCriteria()
  if (missing.length) {
    criteriaError.value = `Please select: ${missing.join(', ')}`
    return
  }
  loading.value = true
  rows.value = []
  selected.value = []
  try {
    const params = {}
    for (const f of spec.value.criteria || []) {
      if (f.param === false) continue
      const v = criteria[f.n]
      if (v === undefined || v === null || v === '') continue
      params[f.param || f.n] = v
    }
    Object.assign(params, spec.value.fetchParams || {})
    const { data } = await http.get(spec.value.fetch.url, { params })
    if (spec.value.mode === 'competency') {
      competency.value = data || {}
      rows.value = []
      rowMeta.value = {}
      initialized.value = true
      return
    }
    rows.value = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : [])
    rowMeta.value = data?.meta || {}
    for (const [k, v] of Object.entries(spec.value.extras || {})) extraValues[k] = v
  } catch (e) {
    loadError.value = e?.response?.data?.message
      || (e?.response?.status ? `could not fetch (HTTP ${e.response.status})` : 'could not fetch')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

const allSelected = computed(() => rows.value.length > 0 && selected.value.length === rows.value.length)

function toggleSelectAll(v) {
  selected.value = v ? rows.value.map((r) => r.uuid) : []
}

function toggleRow(uuid, v) {
  const i = selected.value.indexOf(uuid)
  if (v && i === -1) selected.value.push(uuid)
  if (!v && i !== -1) selected.value.splice(i, 1)
}

async function save() {
  if (!spec.value?.save) return
  submitError.value = ''
  const missing = missingCriteria()
  if (missing.length) {
    submitError.value = `Please select: ${missing.join(', ')}`
    return
  }
  let payload
  try {
    if (spec.value.mode === 'competency') {
      payload = {
        exam: criteria.exam,
        batch: criteria.batch,
        student: criteria.student,
        domains: (competency.value?.domains || []).map((d) => ({
          code: d.code,
          indicators: (d.indicators || []).map((i) => ({ code: i.code, obtained_grade: i.obtained_grade || null })),
        })),
      }
    } else {
      payload = spec.value.save.build({
        criteria: { ...criteria },
        extras: { ...extraValues },
        rows: JSON.parse(JSON.stringify(rows.value)),
        meta: rowMeta.value,
        selected: [...selected.value],
      })
    }
  } catch (e) {
    submitError.value = e?.message || 'could not build the payload'
    return
  }
  if (!payload) {
    submitError.value = 'Nothing to save — select at least one row.'
    return
  }
  saving.value = true
  try {
    await http[spec.value.save.method || 'post'](spec.value.save.url, payload)
    Swal.fire({ icon: 'success', title: spec.value.successMessage || 'Saved successfully', toast: true, position: 'top-end', timer: 3000, showConfirmButton: false })
    await fetchRows()
  } catch (e) {
    const errs = e?.response?.data?.errors
    submitError.value = e?.response?.data?.message
      || (errs ? Object.values(errs).flat()[0] : (e?.response?.status ? `could not save (HTTP ${e.response.status})` : 'could not save'))
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  await loadPreReq()
  initialized.value = !spec.value?.fetch
})
watch(() => route.meta.toolKey, () => {
  if (route.meta.toolKey && tools[route.meta.toolKey]) {
    initialized.value = false
    loadError.value = ''
    rows.value = []
    loadPreReq().then(() => {
      initialized.value = !spec.value?.fetch
    })
  }
})
</script>

<template>
  <div class="space-y-5">
    <PageHeader :title="route.meta.pageTitle || (spec ? spec.title : '')" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="true">
      <div v-if="!spec" class="text-sm text-muted-foreground">Unknown tool.</div>
      <template v-else>
        <Card>
          <CardHeader>
            <CardTitle>{{ spec.title }}</CardTitle>
            <CardDescription v-if="spec.description">{{ spec.description }}</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <Alert v-if="loadError" variant="destructive">
              <AlertDescription>{{ loadError }}</AlertDescription>
            </Alert>
            <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <template v-for="f in spec.criteria" :key="f.n">
                <div v-if="f.t === 'switch'" class="flex items-center gap-2 pt-1">
                  <Checkbox :id="f.n" :checked="!!criteria[f.n]" @update:checked="(v) => (criteria[f.n] = v)" />
                  <Label :for="f.n">{{ f.l || humanize(f.n) }}</Label>
                </div>
                <div v-else class="space-y-1.5">
                  <Label :for="f.n">{{ f.l || humanize(f.n) }}<span v-if="f.req" class="text-destructive"> *</span></Label>
                  <select
                    v-if="f.t === 'select' || f.t === 'multiselect'"
                    :id="f.n"
                    v-model="criteria[f.n]"
                    :multiple="f.t === 'multiselect'"
                    class="w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    :class="f.t === 'multiselect' ? 'min-h-20' : 'h-9'"
                  >
                    <option v-if="f.t !== 'multiselect'" value="" disabled>Select {{ f.l || humanize(f.n) }}</option>
                    <option v-for="o in optionsFor(f)" :key="o.value" :value="o.value">{{ o.label }}</option>
                  </select>
                  <Input
                    v-else
                    :id="f.n"
                    v-model="criteria[f.n]"
                    :type="f.t === 'number' ? 'number' : (f.t === 'date' ? 'date' : 'text')"
                    :placeholder="f.placeholder || ''"
                  />
                </div>
              </template>
              <template v-for="f in spec.extrasFields || []" :key="'x_' + f.n">
                <div class="space-y-1.5">
                  <Label :for="'x_' + f.n">{{ f.l || humanize(f.n) }}</Label>
                  <Input :id="'x_' + f.n" v-model="extraValues[f.n]" :type="f.t === 'number' ? 'number' : 'text'" />
                </div>
              </template>
              <div class="flex items-end">
                <Button v-if="spec.fetch" type="button" :disabled="loading" @click="fetchRows">
                  {{ loading ? 'Fetching…' : (spec.fetchButton || 'Fetch') }}
                </Button>
              </div>
            </div>
            <Alert v-if="criteriaError" variant="destructive">
              <AlertDescription>{{ criteriaError }}</AlertDescription>
            </Alert>
            <p v-if="rowMeta?.roll_number_prefix" class="text-xs text-muted-foreground">
              Roll number prefix: {{ rowMeta.roll_number_prefix }}
            </p>
          </CardContent>
        </Card>

        <Card v-if="spec.mode === 'competency' && competency">
          <CardHeader>
            <CardTitle>Competency evaluation</CardTitle>
            <CardDescription>{{ competency.markRecorded ? 'Recorded — adjust grades and save again.' : 'Set a grade for every indicator, then Save.' }}</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div v-for="d in competency.domains || []" :key="d.code" class="rounded-lg border p-4">
              <h3 class="mb-2 text-sm font-semibold">{{ d.name }}</h3>
              <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                <div v-for="i in d.indicators || []" :key="i.code" class="space-y-1.5">
                  <Label>{{ i.name }}</Label>
                  <select
                    v-model="i.obtained_grade"
                    class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm"
                  >
                    <option value="" disabled>Grade</option>
                    <option v-for="g in competency.grades || []" :key="g.value ?? g.label" :value="g.value ?? g.label">{{ g.label || g.name }}</option>
                  </select>
                </div>
              </div>
            </div>
            <p v-if="!(competency.domains || []).length" class="py-4 text-center text-sm text-muted-foreground">No domains defined for this exam.</p>
            <Alert v-if="submitError" variant="destructive">
              <AlertDescription>{{ submitError }}</AlertDescription>
            </Alert>
            <div class="flex justify-end">
              <Button :disabled="saving" @click="save">{{ saving ? 'Saving…' : 'Save' }}</Button>
            </div>
          </CardContent>
        </Card>

        <Card v-if="rows.length">
          <CardHeader>
            <CardTitle>{{ rows.length }} record(s)</CardTitle>
            <CardDescription v-if="spec.saveHint">{{ spec.saveHint }}</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="overflow-x-auto">
              <table class="w-full border-collapse text-sm">
                <thead>
                  <tr class="border-b bg-muted/40 text-left">
                    <th v-if="spec.rowSelect" class="w-10 px-3 py-2">
                      <Checkbox :checked="allSelected" @update:checked="toggleSelectAll" />
                    </th>
                    <th class="px-3 py-2 font-medium">#</th>
                    <th v-for="c in spec.columns || []" :key="c.k" class="px-3 py-2 font-medium">{{ c.l || humanize(c.k) }}</th>
                    <th v-for="a in assessments" :key="'a_' + a.code" class="px-3 py-2 font-medium">
                      {{ a.name }}<span class="block text-xs font-normal text-muted-foreground">(max {{ a.max_mark }})</span>
                    </th>
                    <th v-for="f in spec.rowFields || []" :key="f.n" class="px-3 py-2 font-medium">
                      {{ f.l || humanize(f.n) }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, ri) in rows" :key="row.uuid || ri" class="border-b last:border-b-0 hover:bg-muted/20">
                    <td v-if="spec.rowSelect" class="px-3 py-2">
                      <Checkbox :checked="selected.includes(row.uuid)" @update:checked="(v) => toggleRow(row.uuid, v)" />
                    </td>
                    <td class="px-3 py-2 text-muted-foreground">{{ ri + 1 }}</td>
                    <td v-for="c in spec.columns || []" :key="c.k" class="px-3 py-2">
                      {{ displayValue(rowVal(row, c.k)) }}
                    </td>
                    <td v-for="a in assessments" :key="'ac_' + a.code" class="px-3 py-2">
                      <Input
                        class="h-8 w-20"
                        type="number"
                        :min="0"
                        :max="a.max_mark"
                        :model-value="markOf(row, a.code)"
                        :disabled="saving"
                        @update:model-value="(v) => setMarkOf(row, a.code, v === '' ? '' : Number(v))"
                      />
                    </td>
                    <td v-for="f in spec.rowFields || []" :key="f.n" class="px-3 py-2">
                      <Checkbox
                        v-if="f.t === 'row-switch'"
                        :checked="!!rowVal(row, f.path || f.n)"
                        :disabled="saving"
                        @update:checked="(v) => setRowVal(row, f.path || f.n, v)"
                      />
                      <select
                        v-else-if="f.t === 'attendance-select'"
                        class="flex h-8 w-28 rounded-md border border-input bg-white px-2 py-0.5 text-sm"
                        :value="rowVal(row, f.path || f.n) ?? ''"
                        :disabled="saving"
                        @change="setRowVal(row, f.path || f.n, $event.target.value)"
                      >
                        <option value="" disabled>—</option>
                        <option v-for="o in normList(preReq.types || [])" :key="o.code || o.value" :value="o.code || o.value">
                          {{ o.label || o.name }}
                        </option>
                      </select>
                      <select
                        v-else-if="f.t === 'row-select'"
                        class="flex h-8 w-44 rounded-md border border-input bg-white px-2 py-0.5 text-sm"
                        :value="rowVal(row, f.path || f.n) ?? ''"
                        :disabled="saving"
                        @change="setRowVal(row, f.path || f.n, $event.target.value)"
                      >
                        <option value="" disabled>—</option>
                        <option v-for="o in normList(preReq[f.key] || [])" :key="o.value" :value="o.value">{{ o.label }}</option>
                      </select>
                      <Input
                        v-else-if="f.t === 'time'"
                        class="h-8 w-28"
                        type="time"
                        :model-value="rowVal(row, f.path || f.n) ?? ''"
                        :disabled="saving"
                        @update:model-value="(v) => setRowVal(row, f.path || f.n, v)"
                      />
                      <Input
                        v-else-if="f.t === 'number'"
                        class="h-8 w-24"
                        type="number"
                        :min="f.min"
                        :max="f.max"
                        :model-value="rowVal(row, f.path || f.n) ?? ''"
                        :disabled="saving"
                        @update:model-value="(v) => setRowVal(row, f.path || f.n, v === '' ? '' : Number(v))"
                      />
                      <Input
                        v-else
                        class="h-8"
                        :model-value="rowVal(row, f.path || f.n) ?? ''"
                        :disabled="saving"
                        @update:model-value="(v) => setRowVal(row, f.path || f.n, v)"
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <Alert v-if="submitError" variant="destructive">
              <AlertDescription>{{ submitError }}</AlertDescription>
            </Alert>
            <div v-if="spec.save" class="flex justify-end">
              <Button type="button" :disabled="saving || (spec.rowSelect && !selected.length)" @click="save">
                {{ saving ? 'Saving…' : (spec.saveButton || 'Save') }}
              </Button>
            </div>
            <p v-else class="text-xs text-muted-foreground">View only — no save action for this tool.</p>
          </CardContent>
        </Card>
        <Card v-else-if="initialized && !loading && spec.fetch">
          <CardContent class="py-6 text-center text-sm text-muted-foreground">
            No records found for the selected criteria.
          </CardContent>
        </Card>
      </template>
    </ParentTransition>
  </div>
</template>

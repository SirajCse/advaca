<script setup>
// OptionsManagerPage (v1.5.17.0) — 1:1 port of the old UI's module option
// config pages, e.g. /reception/config/enquiry-type, /library/config/book-author.
// Verified against advacaold.bdi.bd (fill + payload capture, 2026-11-29):
//   list   GET  app/options?type=<option_type>            {data:[{uuid,name,color,description,position,created_at}]}
//   create POST app/options?type=<option_type>            {name, color, description}  (name unique per type)
//   update PUT  app/options/{uuid}                         {name, color, description}
//   delete DEL  app/options/{uuid}
// Color swatch palette = the exact 20 colors of the old UI (extracted live).
// bank_name / card_provider have no color field (backend OptionRequest has_color=false).
import { computed, reactive, ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
} from '@/components/ui/dropdown-menu'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import ModuleConfigSidebar from '@/views/Components/ModuleConfigSidebar.vue'
import EllipsisVerticalIcon from '@/views/Components/EllipsisVerticalIcon.vue'
import http from '@/lib/http'
import Swal from 'sweetalert2'

const route = useRoute()
const router = useRouter()

const PALETTE = [
  '#fda4af', '#db2777', '#c084fc', '#581c87', '#4f46e5', '#312e81', '#0369a1', '#22d3ee',
  '#5eead4', '#10b981', '#15803d', '#14532d', '#fef08a', '#facc15', '#d97706', '#9a3412',
  '#7f1d1d', '#78716c', '#3f3f46', '#4b5563', '#94a3b8',
]
const NO_COLOR_TYPES = ['bank_name', 'card_provider']

const optionType = computed(() => route.meta.optionType || '')
const label = computed(() => String(route.meta.singularLabel || route.meta.pageTitle || 'Option'))
const hasColor = computed(() => !NO_COLOR_TYPES.includes(optionType.value))
const mode = computed(() => (route.path.endsWith('/create') ? 'create' : (route.params.uuid ? 'edit' : 'list')))
const sidebarItems = computed(() => (route.meta.configSidebar || []).map((s) => ({ label: s.label, to: s.to })))

const list = ref([])
const listLoading = ref(false)
const listError = ref('')
const initialized = ref(false)
const processing = ref(false)
const submitError = ref('')
const fieldErrors = reactive({})
const keepAdding = ref(false)

const form = reactive({ name: '', color: '', description: '' })
let editingUuid = ''

const columns = computed(() => [
  { key: 'name', label: 'Name', sortable: true, raw: true },
  { key: 'description_summary', label: 'Description', sortable: false },
  { key: 'createdAt', label: 'Created At', sortable: true },
])

function resetForm() {
  form.name = ''
  form.color = ''
  form.description = ''
}

async function loadList() {
  listLoading.value = true
  listError.value = ''
  try {
    const { data } = await http.get('/app/options', { params: { type: optionType.value, per_page: 100 } })
    const rows = data?.data || data || []
    list.value = (Array.isArray(rows) ? rows : []).map((r) => ({
      ...r,
      createdAt: r.created_at?.formatted || r.created_at || '',
    }))
  } catch (e) {
    listError.value = e?.response?.data?.message || 'could not load'
  }
  listLoading.value = false
}

async function openEdit(row) {
  router.push(route.path.replace(/\/create$/, '').replace(/\/$/, '') + '/' + row.uuid + '/edit')
}

async function loadRecord() {
  const uuid = route.params.uuid
  if (!uuid) return
  try {
    const { data } = await http.get(`/app/options/${uuid}`)
    const rec = data?.option || data
    form.name = rec?.name || ''
    form.color = rec?.color || rec?.details?.color || ''
    form.description = rec?.description || ''
    editingUuid = uuid
  } catch (e) {
    submitError.value = e?.response?.data?.message || 'could not load record'
  }
}

async function save() {
  processing.value = true
  submitError.value = ''
  for (const k of Object.keys(fieldErrors)) delete fieldErrors[k]
  const payload = { name: form.name, description: form.description }
  if (hasColor.value) payload.color = form.color
  try {
    if (mode.value === 'edit') {
      await http.put(`/app/options/${editingUuid}`, payload)
      Swal.fire({ icon: 'success', title: `${label.value} updated.`, timer: 1600, showConfirmButton: false })
      router.push(route.meta.listPath || route.path.split('/').slice(0, -2).join('/'))
    } else {
      await http.post('/app/options', payload, { params: { type: optionType.value } })
      Swal.fire({ icon: 'success', title: `${label.value} created.`, timer: 1600, showConfirmButton: false })
      if (keepAdding.value) {
        resetForm()
        await loadList()
      } else {
        router.push(route.meta.listPath || route.path.replace(/\/create$/, ''))
      }
    }
  } catch (e) {
    const errs = e?.response?.data?.errors
    if (errs && typeof errs === 'object') {
      for (const [k, v] of Object.entries(errs)) fieldErrors[k] = Array.isArray(v) ? v[0] : String(v)
    }
    submitError.value = e?.response?.data?.message || (Object.keys(fieldErrors)[0] ?? 'could not save')
  }
  processing.value = false
}

async function removeRow(row) {
  const res = await Swal.fire({
    icon: 'warning', title: `Delete ${row.name}?`, showCancelButton: true, confirmButtonText: 'Delete',
  })
  if (!res.isConfirmed) return
  try {
    await http.delete(`/app/options/${row.uuid}`)
    Swal.fire({ icon: 'success', title: `${label.value} deleted.`, timer: 1600, showConfirmButton: false })
    await loadList()
  } catch (e) {
    Swal.fire({ icon: 'error', title: e?.response?.data?.message || 'could not delete' })
  }
}

function onCancel() {
  router.push(route.meta.listPath || route.path.replace(/\/create$/, '').replace(/\/[^/]+\/edit$/, ''))
}

onMounted(async () => {
  if (mode.value === 'list') await loadList()
  else if (mode.value === 'edit') await loadRecord()
  initialized.value = true
})

watch(() => route.path, async (p, o) => {
  if (p === o) return
  initialized.value = false
  submitError.value = ''
  resetForm()
  if (p.endsWith('/create')) { editingUuid = ''; resetForm() }
  else if (route.params.uuid) await loadRecord()
  else await loadList()
  initialized.value = true
})
</script>

<template>
  <ParentTransition>
    <div v-if="mode === 'list'" class="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
      <ModuleConfigSidebar v-if="sidebarItems.length" :sections="sidebarItems" />
      <div>
        <PageHeader :title="label">
          <Button @click="router.push(route.path + '/create')">
            {{ `Add ${label}` }}
          </Button>
        </PageHeader>
        <Alert v-if="listError" variant="destructive" class="mb-4">
          <AlertDescription>{{ listError }}</AlertDescription>
        </Alert>
        <Card>
          <CardContent class="p-0">
            <div v-if="listLoading" class="p-10 text-center text-sm text-muted-foreground">Loading…</div>
            <template v-else-if="list.length">
              <div class="overflow-x-auto">
                <table class="w-full text-sm">
                  <thead>
                    <tr class="border-b bg-muted/50 text-left">
                      <th class="px-4 py-3 font-medium">Name</th>
                      <th class="px-4 py-3 font-medium">Description</th>
                      <th class="px-4 py-3 font-medium">Created At</th>
                      <th class="w-12 px-2 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="row in list" :key="row.uuid" class="border-b transition-colors hover:bg-muted/40">
                      <td class="px-4 py-3">
                        <span class="flex items-center gap-2">
                          <span v-if="row.color" class="inline-block h-3.5 w-3.5 shrink-0 rounded-full" :style="{ backgroundColor: row.color }" />
                          <span>{{ row.name }}</span>
                        </span>
                      </td>
                      <td class="px-4 py-3 text-muted-foreground">{{ row.description_summary || row.description || '' }}</td>
                      <td class="px-4 py-3 text-muted-foreground">{{ row.createdAt }}</td>
                      <td class="px-2 py-3 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger as-child>
                            <Button variant="ghost" size="icon" class="h-8 w-8">
                              <EllipsisVerticalIcon class="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem @click="openEdit(row)">Edit</DropdownMenuItem>
                            <DropdownMenuItem class="text-destructive" @click="removeRow(row)">Delete</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </template>
            <div v-else class="flex flex-col items-center gap-3 px-6 py-16 text-center">
              <div class="text-muted-foreground">Manage all {{ label }}s</div>
              <div class="text-sm text-muted-foreground">List all {{ label }}s</div>
              <Button @click="router.push(route.path + '/create')">{{ `Add ${label}` }}</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>

    <div v-else>
      <PageHeader :title="`${mode === 'edit' ? 'Edit' : 'Add'} ${label}`">
        <Button variant="outline" @click="router.push(route.meta.listPath || route.path.replace(/\/create$/, '').replace(/\/[^/]+\/edit$/, ''))">
          {{ `List all ${label}` }}
        </Button>
      </PageHeader>
      <Alert v-if="submitError" variant="destructive" class="mb-4">
        <AlertDescription>{{ submitError }}</AlertDescription>
      </Alert>
      <Card>
        <CardHeader>
          <CardTitle>{{ mode === 'edit' ? `Edit ${label}` : `Add ${label}` }}</CardTitle>
        </CardHeader>
        <CardContent class="grid grid-cols-1 gap-5">
          <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <Label>Name</Label>
              <Input v-model="form.name" placeholder="Name" name="name" class="mt-1.5" />
              <p v-if="fieldErrors.name" class="mt-1 text-xs text-destructive">{{ fieldErrors.name }}</p>
            </div>
            <div v-if="hasColor">
              <Label>Color</Label>
              <div class="mt-2 flex flex-wrap items-center gap-1.5">
                <button
                  v-for="c in PALETTE" :key="c" type="button"
                  class="h-6 w-6 cursor-pointer rounded-full transition-transform hover:scale-110"
                  :class="form.color === c ? 'ring-2 ring-offset-2 ring-ring' : ''"
                  :style="{ backgroundColor: c }"
                  :aria-label="`Pick color ${c}`"
                  @click="form.color = c"
                />
              </div>
              <p v-if="fieldErrors.color" class="mt-1 text-xs text-destructive">{{ fieldErrors.color }}</p>
            </div>
          </div>
          <div>
            <Label>Description</Label>
            <Textarea v-model="form.description" placeholder="Description" name="description" class="mt-1.5" />
            <p v-if="fieldErrors.description" class="mt-1 text-xs text-destructive">{{ fieldErrors.description }}</p>
          </div>
          <div v-if="mode === 'create'" class="flex items-center gap-2">
            <Checkbox id="keepAdding" v-model:checked="keepAdding" />
            <Label for="keepAdding" class="font-normal">Keep Adding</Label>
          </div>
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2">
              <Button variant="outline" @click="resetForm()">Reset</Button>
            </div>
            <div class="flex items-center gap-2">
              <Button variant="destructive" @click="onCancel">Cancel</Button>
              <Button :disabled="processing" @click="save">
                {{ processing ? 'Saving…' : 'Save' }}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  </ParentTransition>
</template>

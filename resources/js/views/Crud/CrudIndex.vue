<template>
  <div class="space-y-4">
    <PageHeader :title="pageTitle" :navs="navs">
      <template #default>
        <!-- old-app action bar: Add / Filter / Cog / Columns / Options-dots -->
        <div class="flex flex-wrap items-center justify-end gap-2">
          <Button v-if="createRoute" size="sm" @click="goCreate">
            <Plus class="mr-1.5 h-4 w-4" /> {{ trans('global.add', { attribute: singularLabel }) }}
          </Button>
          <Button v-if="createRoute" class="sm:hidden" size="icon" @click="goCreate">
            <Plus class="h-4 w-4" />
          </Button>

          <Button
            v-if="filterFields.length"
            variant="outline"
            size="icon"
            :class="showFilter ? 'bg-primary text-primary-foreground hover:bg-primary' : ''"
            title="Filter"
            @click="toggleFilter"
          >
            <Filter class="h-4 w-4" />
          </Button>

          <Button
            v-if="showCog"
            variant="outline"
            size="icon"
            :class="showConfig ? 'bg-primary text-primary-foreground hover:bg-primary' : ''"
            title="Config"
            @click="configPanel ? toggleConfig() : router.push(configPage)"
          >
            <Settings class="h-4 w-4" />
          </Button>

          <!-- old header Reorder button (Course/Department/Program/... drag sort) -->
          <Button
            v-if="extras.reorder"
            variant="outline"
            size="icon"
            :title="`Reorder ${extras.reorder.label || singularLabel}`"
            @click="openReorder()"
          >
            <MoveVertical class="h-4 w-4" />
          </Button>

          <!-- old per-entity white header buttons (Course: Incharge / Enrollment Seat) -->
          <Button
            v-for="(ha, hi) in extras.headerActions || []"
            :key="hi"
            variant="outline"
            size="sm"
            @click="router.push(ha.path)"
          >
            {{ ha.label }}
          </Button>

          <DropdownMenu v-if="visibleColumns.length">
            <DropdownMenuTrigger as-child>
              <Button variant="outline" size="icon" title="Columns">
                <Columns3 class="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" class="w-56">
              <DropdownMenuCheckboxItem
                v-for="col in selectableColumns"
                :key="col.k"
                :checked="!hiddenCols.has(col.k)"
                @update:checked="(v) => toggleColumn(col.k, v)"
                @click.stop
              >
                {{ col.l === 'selectAll' ? 'Select All' : col.l }}
              </DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <Button variant="outline" size="icon" title="Open options">
                <MoreVertical class="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" class="w-48">
              <DropdownMenuItem v-if="importEndpoint" @click="showImport = !showImport">
                <Upload class="mr-2 h-4 w-4" /> Import
              </DropdownMenuItem>
              <DropdownMenuItem @click="reload(currentPage)">
                <RefreshCw class="mr-2 h-4 w-4" /> Refresh
              </DropdownMenuItem>
              <DropdownMenuItem @click="printList">
                <Printer class="mr-2 h-4 w-4" /> Print
              </DropdownMenuItem>
              <DropdownMenuItem @click="printList">
                <FileText class="mr-2 h-4 w-4" /> Generate PDF
              </DropdownMenuItem>
              <DropdownMenuItem @click="exportRows(false)">
                <FileSpreadsheet class="mr-2 h-4 w-4" /> Export to Excel
              </DropdownMenuItem>
              <DropdownMenuItem v-if="extras.exportAll" @click="exportRows(true)">
                <FileSpreadsheet class="mr-2 h-4 w-4" /> Export All to Excel
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </template>
    </PageHeader>

    <Alert v-if="listError" variant="destructive">
      <AlertDescription>{{ listError }}</AlertDescription>
    </Alert>

    <!-- Filter panel (old drawer fields, inline card) -->
    <Card v-if="showFilter && filterFields.length" class="rounded-lg border shadow-sm">
      <CardHeader class="pb-2">
        <CardTitle>Filter</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <template v-for="ff in filterFields" :key="ff.n">
            <div v-if="ff.t === 'radio'" class="space-y-1.5">
              <Label>{{ ff.l }}</Label>
              <RadioGroup
                :model-value="String(filterForm[ff.n] ?? '')"
                class="flex flex-wrap items-center gap-4"
                @update:model-value="(v) => (filterForm[ff.n] = v)"
              >
                <div v-for="o in filterOptions(ff)" :key="o.value" class="flex items-center gap-2">
                  <RadioGroupItem :id="`f-${ff.n}-${o.value}`" :value="o.value" />
                  <Label :for="`f-${ff.n}-${o.value}`" class="cursor-pointer font-normal">{{ o.label }}</Label>
                </div>
              </RadioGroup>
            </div>
            <div v-else-if="ff.t === 'select'" class="space-y-1.5">
              <Label :for="`f-${ff.n}`">{{ ff.l }}</Label>
              <select
                :id="`f-${ff.n}`"
                :value="filterForm[ff.n] ?? ''"
                class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                @change="filterForm[ff.n] = $event.target.value"
              >
                <option value="">{{ ff.l }}</option>
                <option v-for="o in filterOptions(ff)" :key="o.value" :value="o.value">{{ o.label }}</option>
              </select>
            </div>
            <div v-else-if="ff.t === 'search-select'" class="space-y-1.5">
              <SearchSelect
                :model-value="filterForm[ff.n] ?? ''"
                :label="ff.l"
                :name="ff.n"
                :endpoint="ff.endpoint"
                :value-prop="ff.valueProp || 'uuid'"
                :label-prop="ff.labelProp || 'name'"
                :display-format="ff.displayFormat || ''"
                placeholder="Type to search..."
                @update:model-value="(v) => (filterForm[ff.n] = v)"
              />
            </div>
            <div v-else class="space-y-1.5">
              <Label :for="`f-${ff.n}`">{{ ff.l }}</Label>
              <flat-pickr
                v-if="ff.t === 'date'"
                :model-value="filterForm[ff.n] || ''"
                :config="{ dateFormat: 'Y-m-d' }"
                :placeholder="ff.l"
                @update:model-value="(v) => (filterForm[ff.n] = v || '')"
              />
              <Input
                v-else
                :id="`f-${ff.n}`"
                :model-value="filterForm[ff.n] ?? ''"
                :placeholder="ff.l"
                @update:model-value="(v) => (filterForm[ff.n] = v)"
              />
            </div>
          </template>
        </div>
        <div class="flex items-center justify-end gap-2">
          <Button variant="destructive" size="sm" @click="clearFilters">Cancel</Button>
          <Button size="sm" @click="applyFilters">Filter</Button>
        </div>
      </CardContent>
    </Card>

    <!-- Import panel (old inline import: Upload File + Validate File + Cancel) -->
    <Card v-if="showImport && importEndpoint" class="rounded-lg border shadow-sm">
      <CardHeader class="pb-2">
        <CardTitle>Import</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="flex justify-center py-6">
          <label class="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
            <Upload class="h-4 w-4" /> Upload File
            <input type="file" class="hidden" accept=".xlsx,.xls,.csv" @change="onImportFile" />
          </label>
        </div>
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <Checkbox id="import-validate" :checked="importValidate" @update:checked="(v) => (importValidate = v)" />
            <Label for="import-validate">Validate File</Label>
          </div>
          <Button variant="destructive" size="sm" @click="showImport = false">Cancel</Button>
        </div>
        <Alert v-if="importMessage" :variant="importError ? 'destructive' : 'default'">
          <AlertDescription>{{ importMessage }}</AlertDescription>
        </Alert>
      </CardContent>
    </Card>

    <!-- Config panel (old Cog: module number configs) -->
    <Card v-if="showConfig && configPanel" class="rounded-lg border shadow-sm">
      <CardHeader class="pb-2">
        <CardTitle>{{ configPanel.title || 'Config' }}</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div
          v-for="grp in configPanel.groups"
          :key="grp.label"
          class="grid gap-4 rounded-lg border p-4 md:grid-cols-2 xl:grid-cols-3"
        >
          <div class="md:col-span-2 xl:col-span-3 text-sm font-semibold text-muted-foreground">{{ grp.label }}</div>
          <div v-for="key in grp.keys" :key="key" class="space-y-1.5">
            <Label :for="`cfg-${key}`">{{ configPanel.labels?.[key] || key.replace(/_/g, ' ') }}</Label>
            <Input
              :id="`cfg-${key}`"
              :type="key.endsWith('_digit') ? 'number' : 'text'"
              :model-value="configForm[key] ?? ''"
              @update:model-value="(v) => (configForm[key] = v)"
            />
          </div>
        </div>
        <div class="flex items-center justify-end gap-2">
          <Button variant="outline" size="sm" @click="resetConfigForm">Reset</Button>
          <Button variant="destructive" size="sm" @click="showConfig = false">Cancel</Button>
          <Button size="sm" :disabled="configSaving" @click="saveConfig">{{ configSaving ? 'Saving...' : 'Save' }}</Button>
        </div>
      </CardContent>
    </Card>

    <!-- Reorder dialog (old BaseModal + vuedraggable; saved via POST {index}/reorder) -->
    <Dialog :open="showReorder" @update:open="(v) => (showReorder = v)">
      <DialogContent class="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {{ reorderScope && extras.rowReorder ? extras.rowReorder.label : `Reorder ${extras.reorder?.label || singularLabel}` }}
          </DialogTitle>
        </DialogHeader>
        <div v-if="reorderLoading" class="space-y-2 py-2">
          <Skeleton v-for="i in 4" :key="i" class="h-9 w-full" />
        </div>
        <template v-else>
          <p v-if="!reorderRows.length" class="py-3 text-sm text-muted-foreground">No records to reorder.</p>
          <div v-else class="max-h-80 space-y-1.5 overflow-auto py-1">
            <div
              v-for="(r, i) in reorderRows"
              :key="r.uuid"
              class="flex items-center justify-between rounded-lg border px-3 py-2"
            >
              <span class="flex min-w-0 items-center gap-2 text-sm">
                <MoveVertical class="h-4 w-4 shrink-0 cursor-grab text-muted-foreground" />
                <span class="truncate">{{ reorderRowLabel(r) }}</span>
              </span>
              <span class="flex shrink-0 items-center gap-0.5">
                <Button variant="ghost" size="icon" class="h-7 w-7" :disabled="i === 0" @click="reorderMove(i, -1)">
                  <ChevronUp class="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" class="h-7 w-7" :disabled="i === reorderRows.length - 1" @click="reorderMove(i, 1)">
                  <ChevronDown class="h-4 w-4" />
                </Button>
              </span>
            </div>
          </div>
        </template>
        <DialogFooter class="gap-2">
          <Button variant="destructive" size="sm" @click="showReorder = false">Cancel</Button>
          <Button size="sm" :disabled="reorderSaving || reorderLoading || !reorderRows.length" @click="saveReorder">
            {{ reorderSaving ? 'Saving...' : 'Reorder' }}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

    <ParentTransition :visibility="initialized">
      <Card class="rounded-lg border shadow-sm">
        <!-- toolbar: search -->
        <div
          v-if="keySearch"
          class="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3"
        >
          <div class="relative w-full max-w-xs">
            <Search class="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              v-model="search"
              :placeholder="keySearchLabel"
              class="pl-8 bg-white"
              @keyup.enter="reload()"
            />
          </div>
          <div class="flex items-center gap-2">
            <Select v-model="perPage">
              <SelectTrigger class="h-8 w-[110px] bg-white text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="n in perPageOptions" :key="n" :value="String(n)">{{ n }} / page</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <CardContent class="p-0">
          <!-- loading skeleton -->
          <div v-if="loading && !rows.length" class="space-y-2 p-5">
            <Skeleton v-for="i in 5" :key="i" class="h-9 w-full" />
          </div>

          <!-- empty (old rich empty state) -->
          <div v-else-if="!rows.length" class="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <ListTodo class="h-10 w-10 text-muted-foreground/50" />
            <p class="text-lg text-muted-foreground">Manage all {{ pageTitle }}</p>
            <p class="max-w-2xl text-sm text-muted-foreground">{{ emptyText }}</p>
            <Button v-if="createRoute" size="sm" class="mt-1" @click="goCreate">
              {{ trans('global.add', { attribute: singularLabel }) }}
            </Button>
          </div>

          <!-- table -->
          <div v-else class="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow class="bg-muted/50 hover:bg-muted/50">
                  <TableHead
                    v-for="col in visibleColumns"
                    :key="col.k"
                    :class="['whitespace-nowrap text-xs uppercase tracking-wide', col.s && col.k !== 'selectAll' ? 'cursor-pointer select-none' : '']"
                    @click="col.s && col.k !== 'selectAll' && sortBy(col.k)"
                  >
                    <Checkbox v-if="col.k === 'selectAll'" disabled />
                    <span v-else class="inline-flex items-center gap-1">
                      {{ col.l }}
                      <ArrowUpDown v-if="col.s" class="h-3 w-3 opacity-40" :class="sortKey === col.k ? 'opacity-100' : ''" />
                    </span>
                  </TableHead>
                  <TableHead v-if="hasActions" class="w-16 text-center"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow v-for="(row, idx) in rows" :key="row.uuid || idx" class="group">
                  <TableCell v-for="col in visibleColumns" :key="col.k" class="max-w-[280px]">
                    <Checkbox v-if="col.k === 'selectAll'" disabled />
                    <div v-else class="truncate">
                      {{ cellValue(row, col) }}
                      <span v-if="col.sub && resolveKey(row, col.sub) !== undefined" class="block text-xs text-muted-foreground">{{ displayValue(resolveKey(row, col.sub)) }}</span>
                    </div>
                  </TableCell>
                  <TableCell v-if="hasActions" class="text-center">
                    <DropdownMenu>
                      <DropdownMenuTrigger as-child>
                        <Button variant="ghost" size="icon" class="h-8 w-8">
                          <MoreVertical class="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" class="w-52">
                        <DropdownMenuItem v-if="showRoute" @click="goShow(row)">
                          <Eye class="mr-2 h-4 w-4" /> Show
                        </DropdownMenuItem>
                        <DropdownMenuItem v-if="extras.rowPrint" @click="printRow(row)">
                          <Printer class="mr-2 h-4 w-4" /> Print {{ extras.rowPrint.label }}
                        </DropdownMenuItem>
                        <DropdownMenuItem v-if="extras.rowAdd" @click="rowAdd(row)">
                          <Plus class="mr-2 h-4 w-4" /> {{ extras.rowAdd.label }}
                        </DropdownMenuItem>
                        <DropdownMenuItem v-if="extras.rowReorder" @click="openReorder(row)">
                          <MoveVertical class="mr-2 h-4 w-4" /> {{ extras.rowReorder.label }}
                        </DropdownMenuItem>
                        <DropdownMenuItem v-if="editRoute" @click="goEdit(row)">
                          <Pencil class="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem v-if="duplicateRoute" @click="goDuplicate(row)">
                          <Copy class="mr-2 h-4 w-4" /> Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem v-if="route.meta.actions?.destroy" class="text-destructive focus:text-destructive" @click="remove(row)">
                          <Trash2 class="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>

        <!-- pagination (old: "Showing X to Y of Z results" + per page + pager) -->
        <div v-if="lastPage > 1 || rows.length" class="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3 text-sm text-muted-foreground">
          <span>Showing {{ from }} to {{ to }} of {{ total }} results</span>
          <div class="flex items-center gap-2">
            <Select v-model="perPage">
              <SelectTrigger class="h-8 w-[110px] bg-white text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="n in perPageOptions" :key="n" :value="String(n)">{{ n }} per page</SelectItem>
              </SelectContent>
            </Select>
            <div v-if="lastPage > 1" class="flex items-center gap-1">
              <Button variant="outline" size="icon" class="h-8 w-8" :disabled="currentPage <= 1" @click="goPage(currentPage - 1)">
                <ChevronLeft class="h-4 w-4" />
              </Button>
              <template v-for="p in pageNumbers" :key="p">
                <Button
                  variant="outline"
                  size="icon"
                  class="h-8 w-8"
                  :class="p === currentPage ? 'bg-primary text-primary-foreground hover:bg-primary' : ''"
                  @click="goPage(p)"
                >
                  {{ p }}
                </Button>
              </template>
              <Button variant="outline" size="icon" class="h-8 w-8" :disabled="currentPage >= lastPage" @click="goPage(currentPage + 1)">
                <ChevronRight class="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </ParentTransition>
  </div>
</template>

<script setup>
import { computed, reactive, ref, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Swal from 'sweetalert2'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog'
import PageHeader from '@/views/Components/PageHeader.vue'
import SearchSelect from '@/views/Components/SearchSelect.vue'
import flatPickr from '@/views/Components/flat-pickr.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import { trans } from '@/spec/lang'
import { createCrudApi, normalizeList } from '@/api/crud'
import { resolveKey, displayValue } from '@/lib/helpers'
import { listExtras, configPanelFor, configPageFor } from '@/spec/list-extras'
import http from '@/lib/http'
import {
  Plus, Search, ChevronLeft, ChevronRight, ChevronUp, ChevronDown, MoreVertical, Eye, Pencil, Copy, Trash2, ArrowUpDown,
  Filter, Settings, Columns3, Upload, RefreshCw, Printer, FileText, FileSpreadsheet, ListTodo, MoveVertical,
} from 'lucide-vue-next'

const route = useRoute()
const router = useRouter()

const entity = computed(() => route.meta.entity || {})
const entityKey = computed(() => route.meta.entityKey || '')
const pageTitle = computed(() => route.meta.pageTitle || entity.value.label || '')
const singularLabel = computed(() => route.meta.singularLabel || pageTitle.value)
const extras = computed(() => listExtras(entityKey.value))
const columns = computed(() => (entity.value.columns || []).filter((c) => c.k))
const selectableColumns = computed(() => columns.value.filter((c) => c.k !== 'selectAll' || true))
const keySearch = computed(() => !!route.meta.keySearch)
const keySearchLabel = computed(() => route.meta.keySearchLabel || 'Search...')
const emptyText = computed(() => extras.value.emptyText || `${pageTitle.value} module — record and manage every entry from this page.`)
const filterFields = computed(() => extras.value.filters || [])
const configPanel = computed(() => configPanelFor(entityKey.value))
// module config page (Cog target for modules whose config lives on
// /{module}/config/general — same fields as the old app's config drawer)
const configPage = computed(() => configPageFor(entityKey.value))
const showCog = computed(() => !!configPanel.value || !!configPage.value)
const importEndpoint = computed(() => {
  if (!extras.value.import || !entity.value.endpoints?.index) return ''
  return `${String(entity.value.endpoints.index).replace(/\/$/, '')}/import`
})

const createRoute = computed(() => route.meta.actions?.create || null)
const editRoute = computed(() => route.meta.actions?.edit || null)
const showRoute = computed(() => route.meta.actions?.show || null)
const duplicateRoute = computed(() => route.meta.actions?.duplicate || null)
const hasActions = computed(() => !!(createRoute.value || editRoute.value || showRoute.value || duplicateRoute.value || route.meta.actions?.destroy))

// ---- column visibility (old table-columns menu; persisted per entity) ----
const COLS_STORE = 'advaca-cols'
const hiddenCols = ref(new Set())
try {
  const saved = JSON.parse(localStorage.getItem(COLS_STORE) || '{}')
  if (saved[entityKey.value]) hiddenCols.value = new Set(saved[entityKey.value])
  else if (extras.value.defaultHidden) hiddenCols.value = new Set(extras.value.defaultHidden)
} catch { /* ignore */ }
function persistCols() {
  try {
    const saved = JSON.parse(localStorage.getItem(COLS_STORE) || '{}')
    saved[entityKey.value] = [...hiddenCols.value]
    localStorage.setItem(COLS_STORE, JSON.stringify(saved))
  } catch { /* ignore */ }
}
function toggleColumn(k, visible) {
  const next = new Set(hiddenCols.value)
  if (visible) next.delete(k)
  else next.add(k)
  hiddenCols.value = next
  persistCols()
}
const visibleColumns = computed(() => columns.value.filter((c) => !hiddenCols.value.has(c.k)))

// ---- panels ----
const showFilter = ref(false)
const showImport = ref(false)
const showConfig = ref(false)
const filterForm = reactive({})
const importValidate = ref(false)
const importMessage = ref('')
const importError = ref(false)
const importBusy = ref(false)
const configForm = reactive({})
const configSaving = ref(false)
const panelPreReq = ref({})

function toggleFilter() {
  showFilter.value = !showFilter.value
  if (showFilter.value && filterFields.value.length && !Object.keys(panelPreReq.value).length) loadFilterPreReq()
}
function toggleConfig() {
  showConfig.value = !showConfig.value
  if (showConfig.value && configPanel.value && !Object.keys(configForm).length) loadConfig()
}
function resetConfigForm() {
  loadConfig()
}

function filterOptions(ff) {
  if (ff.options && ff.options.length) return ff.options
  const key = ff.optionsKey
  if (!key) return []
  const groups = [panelPreReq.value]
  for (const g of groups) {
    const v = g?.[key]
    if (Array.isArray(v) && v.length) {
      const lp = ff.labelProp || 'label'
      const vp = ff.valueProp || 'value'
      return v.map((o) => (typeof o === 'object'
        ? { value: o[vp] ?? o.uuid ?? o.id ?? o.value ?? '', label: String(o[lp] ?? o.name ?? o.label ?? '') }
        : { value: o, label: String(o) }))
    }
  }
  return []
}

async function loadFilterPreReq() {
  if (!entity.value.endpoints?.preRequisite) return
  try {
    panelPreReq.value = await createCrudApi({ preRequisite: entity.value.endpoints.preRequisite }).preRequisite()
  } catch { /* filter options degrade gracefully */ }
}

async function loadConfig() {
  try {
    const { data } = await http.get('config', { params: { type: configPanel.value.configType } })
    const cfg = data?.data ?? data ?? {}
    for (const grp of configPanel.value.groups) {
      for (const key of grp.keys) configForm[key] = cfg[key] ?? ''
    }
  } catch { /* panel stays empty, save reports the error */ }
}

async function saveConfig() {
  configSaving.value = true
  try {
    await http.post('config', { type: configPanel.value.configType, ...configForm })
    Swal.fire({ icon: 'success', text: 'Config updated.', toast: true, position: 'top-end', timer: 3000, showConfirmButton: false })
  } catch (e) {
    const msg = e?.response?.data?.message || (e?.response?.data?.errors?.message) || 'Config could not be saved.'
    Swal.fire({ icon: 'error', text: msg, toast: true, position: 'top-end', timer: 4000, showConfirmButton: false })
  } finally {
    configSaving.value = false
  }
}

function applyFilters() {
  const q = {}
  for (const ff of filterFields.value) {
    const v = filterForm[ff.n]
    if (v !== '' && v !== undefined && v !== null) q[ff.n] = v
  }
  filterQuery.value = q
  reload(1)
  showFilter.value = false
}

function clearFilters() {
  for (const ff of filterFields.value) filterForm[ff.n] = ''
  filterQuery.value = {}
  reload(1)
  showFilter.value = false
}

async function onImportFile(ev) {
  const file = ev.target?.files?.[0]
  if (!file || !importEndpoint.value) return
  importBusy.value = true
  importMessage.value = ''
  try {
    const fd = new FormData()
    fd.append('file', file)
    if (importValidate.value) fd.append('validate_only', '1')
    const { data } = await http.post(importEndpoint.value, fd, { headers: { 'Content-Type': 'multipart/form-data' } })
    importError.value = false
    importMessage.value = data?.message || 'Import completed.'
    reload(1)
  } catch (e) {
    importError.value = true
    importMessage.value = e?.response?.data?.message || 'Import failed. Please check the file format.'
  } finally {
    importBusy.value = false
    if (ev.target) ev.target.value = ''
  }
}

// ---- print / exports (old behaviour: print CSS / export endpoints) ----
function printList() {
  window.print()
}

function csvEscape(v) {
  const s = v === null || v === undefined ? '' : String(v)
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

function downloadCsv(rowsOut, colsOut, name) {
  const head = colsOut.filter((c) => c.k !== 'selectAll').map((c) => csvEscape(c.l)).join(',')
  const body = rowsOut.map((r) => colsOut.filter((c) => c.k !== 'selectAll').map((c) => csvEscape(displayValue(resolveKey(r, c.k)))).join(',')).join('\n')
  const blob = new Blob([`\uFEFF${head}\n${body}`], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${name || pageTitle.value || 'export'}-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

async function exportRows(all) {
  const colsOut = visibleColumns.value
  try {
    if (entity.value.endpoints?.export !== false && entity.value.endpoints?.index) {
      // old app hits the server export endpoint (Excel) with current filters
      const base = String(entity.value.endpoints.index).replace(/\/$/, '')
      const params = { ...(route.meta.listParams || {}), ...(filterQuery.value || {}) }
      if (all) params.output = 'export_all_excel'
      const resp = await http.get(`${base}/export`, { params, responseType: 'blob' })
      const url = URL.createObjectURL(resp.data)
      const a = document.createElement('a')
      a.href = url
      a.download = `${(route.meta.pageTitle || 'export').replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().slice(0, 10)}.xls`
      a.click()
      URL.revokeObjectURL(url)
      return
    }
  } catch { /* endpoint missing / permission — fall back to local CSV */ }
  if (all) {
    try {
      const resp = await api.list({ current_page: 1, per_page: 1000, ...filterQuery.value })
      const norm = normalizeList(resp)
      downloadCsv(norm.rows, colsOut, `${pageTitle.value}-all`)
    } catch { /* interceptor toasts */ }
    return
  }
  downloadCsv(rows.value, colsOut, pageTitle.value)
}

const initialized = ref(false)
const loading = ref(false)
const listError = ref('')
const rows = ref([])
const total = ref(0)
const currentPage = ref(1)
const lastPage = ref(1)
const perPageNum = ref(20)
const sortKey = ref('')
const sortOrder = ref('asc')
const search = ref('')
const filterQuery = ref({})

const perPageOptions = [10, 20, 50, 100]
const perPage = ref('20')

const from = computed(() => (total.value ? (currentPage.value - 1) * perPageNum.value + 1 : 0))
const to = computed(() => Math.min(currentPage.value * perPageNum.value, total.value))
const pageNumbers = computed(() => {
  const pages = []
  const start = Math.max(1, currentPage.value - 2)
  const end = Math.min(lastPage.value, start + 4)
  for (let i = start; i <= end; i += 1) pages.push(i)
  return pages
})

const api = createCrudApi(entity.value.endpoints || {})

async function fetchRows() {
  if (!entity.value.endpoints?.index) {
    initialized.value = true
    return
  }
  loading.value = true
  try {
    const params = {
      current_page: currentPage.value,
      per_page: Number(perPage.value),
      sort: sortKey.value ? snakeCase(sortKey.value) : undefined,
      order: sortOrder.value,
      search: search.value || undefined,
      ...(route.meta.listParams || {}),
      ...(filterQuery.value || {}),
      // passQuery entities forward the URL query (?type=enquiry_source on the
      // Options list, ?status=alumni on student lists...)
      ...(route.meta.passQuery ? Object.fromEntries(Object.entries(route.query).filter(([, v]) => v !== '' && v !== undefined && v !== null)) : {}),
    }
    const resp = await api.list(params)
    const norm = normalizeList(resp)
    rows.value = norm.rows
    total.value = Number(norm.meta.total ?? norm.rows.length)
    lastPage.value = Number(norm.meta.last_page ?? 1)
    currentPage.value = Number(norm.meta.current_page ?? currentPage.value)
    listError.value = ''
  } catch (e) {
    rows.value = []
    const status = e?.response?.status
    listError.value = e?.response?.data?.message
      || (status ? `The list could not be loaded (HTTP ${status}). Please retry.` : 'The list could not be loaded. Please retry.')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

function reload(page = 1) {
  currentPage.value = page
  fetchRows()
}

function goPage(p) {
  if (p < 1 || p > lastPage.value) return
  currentPage.value = p
  fetchRows()
}

function sortBy(key) {
  if (sortKey.value === key) {
    sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortOrder.value = 'asc'
  }
  fetchRows()
}

function snakeCase(s) {
  return String(s).replace(/([a-z\d])([A-Z])/g, '$1_$2').toLowerCase()
}

function cellValue(row, col) {
  // resolveKey bridges the backend's snake_case resources with the spec's
  // camelCase keys (codeNumber -> code_number) and dot paths; displayValue
  // renders Cal date objects / enum details / arrays as readable text.
  return displayValue(resolveKey(row, col.k))
}

const baseName = computed(() => {
  const n = String(route.name || '')
  return n.endsWith('List') ? n.slice(0, -4) : n
})

function goCreate() { router.push({ name: baseName.value + 'Create' }) }
function goEdit(row) { router.push({ name: baseName.value + 'Edit', params: { uuid: row.uuid } }) }
function goShow(row) { router.push({ name: baseName.value + 'Show', params: { uuid: row.uuid } }) }
function goDuplicate(row) { router.push({ name: baseName.value + 'Duplicate', params: { uuid: row.uuid } }) }

function rowAdd(row) {
  const cfg = extras.value.rowAdd
  if (!cfg) return
  router.push({ path: cfg.path, query: { [cfg.param]: row.uuid } })
}

async function printRow(row) {
  const cfg = extras.value.rowPrint
  if (!cfg) return
  try {
    const path = String(cfg.path).replace('{uuid}', encodeURIComponent(row.uuid))
    // old app window.open's the print/export URL; here it is fetched with the
    // bearer token and opened as a blob (same-origin session cookies no longer
    // exist once the SPA is served from a different path)
    const resp = await http.get(path, { responseType: 'blob' })
    const url = URL.createObjectURL(resp.data)
    window.open(url, '_blank')?.focus()
  } catch { /* handled by http interceptor */ }
}

// ---- reorder (header drag sort + scoped row reorder, old BaseModal) ----
const showReorder = ref(false)
const reorderLoading = ref(false)
const reorderSaving = ref(false)
const reorderRows = ref([])
const reorderScope = ref(null)

function openReorder(row = null) {
  if (row && !extras.value.rowReorder) return
  if (!row && !extras.value.reorder) return
  reorderScope.value = row
  showReorder.value = true
  loadReorderRows()
}

function reorderRowLabel(r) {
  const cfg = reorderScope.value ? extras.value.rowReorder : extras.value.reorder
  const lp = cfg?.labelProp || 'name'
  return r[lp] ?? r.name ?? r.title ?? r.code_number ?? r.uuid
}

async function loadReorderRows() {
  reorderLoading.value = true
  try {
    if (reorderScope.value && extras.value.rowReorder) {
      const cfg = extras.value.rowReorder
      const { data } = await http.get(cfg.fetchPath, { params: { [cfg.fetchParam]: reorderScope.value.uuid, all: true } })
      reorderRows.value = Array.isArray(data) ? data : (data?.data || [])
    } else {
      const resp = await api.list({ all: 1, per_page: 1000 })
      reorderRows.value = normalizeList(resp).rows
    }
  } catch {
    reorderRows.value = []
  }
  reorderLoading.value = false
}

function reorderMove(i, dir) {
  const arr = [...reorderRows.value]
  const j = i + dir
  if (j < 0 || j >= arr.length) return
  ;[arr[i], arr[j]] = [arr[j], arr[i]]
  reorderRows.value = arr
}

async function saveReorder() {
  const scoped = !!reorderScope.value
  const cfg = scoped ? extras.value.rowReorder : extras.value.reorder
  if (!cfg) return
  reorderSaving.value = true
  try {
    let url = cfg.savePath
    let key = cfg.itemKey
    if (!scoped) {
      const base = String(entity.value.endpoints?.index || '').replace(/\/$/, '')
      url = `${base}/reorder`
      key = cfg.key
    }
    const payload = { [key]: reorderRows.value.map((r) => ({ uuid: r.uuid })) }
    if (scoped && cfg.fetchParam) payload[cfg.fetchParam] = reorderScope.value.uuid
    await http.post(url, payload)
    Swal.fire({ icon: 'success', text: 'Order saved.', toast: true, position: 'top-end', timer: 3000, showConfirmButton: false })
    showReorder.value = false
    reload(currentPage.value)
  } catch (e) {
    const msg = e?.response?.data?.message || 'Order could not be saved.'
    Swal.fire({ icon: 'error', text: msg, toast: true, position: 'top-end', timer: 4000, showConfirmButton: false })
  } finally {
    reorderSaving.value = false
  }
}

async function remove(row) {
  const confirmed = await Swal.fire({
    title: `Delete this ${singularLabel.value}?`,
    text: 'This action cannot be undone.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#6d28d9',
    cancelButtonColor: '#ef4444',
    confirmButtonText: 'Delete',
  })
  if (!confirmed.isConfirmed) return
  try {
    await api.destroy(row.uuid)
    Swal.fire({ icon: 'success', text: singularLabel.value + ' deleted.', toast: true, position: 'top-end', timer: 3000, showConfirmButton: false })
    reload(currentPage.value)
  } catch { /* handled by http interceptor */ }
}

const navs = computed(() => route.meta.navs || [])

watch(perPage, () => reload(1))

onMounted(fetchRows)
</script>

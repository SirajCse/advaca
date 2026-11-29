<script setup>
// Generic module configuration page (v1.5.17.0) — renders every module's
// config section (spec/module-configs.js, ported 1:1 from the backend's
// resources/var/config.json). Contract verified against the untouched v5.5.3:
//   GET  app/config?type=<section>          -> flat {name: value} for the section
//   GET  config/pre-requisite?type=a,b     -> select lists (ListHelper::getLists)
//   POST app/config  { type: <section>, ...values }   (StoreConfig::execute)
// Secrets arrive masked as config('app.mask') ('xxxxxxxxxx'); sending the mask
// back keeps the stored value (StoreConfig::store walks the params).
import { computed, reactive, ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import ModuleConfigSidebar from '@/views/Components/ModuleConfigSidebar.vue'
import { MODULE_CONFIGS, MODULE_CONFIG_ROUTES } from '@/spec/module-configs'
import http from '@/lib/http'
import { getConfigPreRequisite } from '@/api/config'
import Swal from 'sweetalert2'

const route = useRoute()

const initialized = ref(false)
const processing = ref(false)
const submitError = ref('')
const loadError = ref('')
const lists = ref({})
const form = reactive({})
const currentSection = ref('')

const def = computed(() => MODULE_CONFIG_ROUTES[route.path] || null)
const sectionDef = computed(() => (def.value ? MODULE_CONFIGS[def.value.section] : null))
const title = computed(() => {
  if (!def.value) return 'Config'
  const base = String(route.meta.pageTitle || def.value.section).replace(/\b\w/g, (c) => c.toUpperCase())
  return base
})
const fieldFilterRe = computed(() => {
  if (!def.value || !def.value.fieldFilter) return null
  try {
    return new RegExp(def.value.fieldFilter)
  } catch { return null }
})
const fields = computed(() => {
  if (!sectionDef.value) return []
  return (sectionDef.value.fields || []).filter((f) => (fieldFilterRe.value ? fieldFilterRe.value.test(f.n) : true))
})
const hasBackendSection = computed(() => !!sectionDef.value)
const sidebarItems = computed(() => {
  const metaSidebar = route.meta.configSidebar
  if (Array.isArray(metaSidebar) && metaSidebar.length) {
    return metaSidebar.map((s) => ({ label: s.label, to: s.to || route.path }))
  }
  return (def.value?.sidebar || []).map((s) => ({ label: s.label, to: s.to || route.path }))
})

function humanize(v) {
  return String(v).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
}

function listFor(f) {
  const raw = lists.value[f.list]
  if (Array.isArray(raw)) {
    return raw.map((o) => (typeof o === 'object' ? { value: o.value ?? o.label, label: o.label ?? String(o.value) } : { value: o, label: humanize(o) }))
  }
  return []
}

function boolVal(v) {
  return v === true || v === '1' || v === 1 || v === 'true'
}

async function load() {
  initialized.value = false
  loadError.value = ''
  submitError.value = ''
  if (!def.value || !sectionDef.value) {
    initialized.value = true
    return
  }
  const section = def.value.section
  currentSection.value = section
  // pre-requisite lists (fire and forget — a failure must not block the page)
  if ((sectionDef.value.preReqTypes || []).length) {
    getConfigPreRequisite({ type: sectionDef.value.preReqTypes.join(',') })
      .then((r) => { lists.value = r.data || {} })
      .catch(() => { lists.value = {} })
  }
  try {
    const { data } = await http.get('/app/config', { params: { type: section } })
    const values = data && typeof data === 'object' ? data : {}
    for (const f of fields.value) {
      let v = values[f.n]
      if (f.t === 'switch') form[f.n] = boolVal(v)
      else form[f.n] = v === null || v === undefined ? '' : v
    }
  } catch (e) {
    const status = e?.response?.status
    loadError.value = e?.response?.data?.message
      || (status ? `could not load (HTTP ${status})` : 'could not load')
  }
  initialized.value = true
}

async function save() {
  processing.value = true
  submitError.value = ''
  try {
    const payload = { type: def.value.section }
    for (const f of fields.value) payload[f.n] = form[f.n]
    await http.post('/app/config', payload)
    Swal.fire({ icon: 'success', title: 'Saved', toast: true, position: 'top-end', timer: 2500, showConfirmButton: false })
  } catch (e) {
    submitError.value = e?.response?.data?.message
      || (e?.response?.data?.errors ? Object.values(e.response.data.errors).flat()[0] : 'could not save')
  } finally {
    processing.value = false
  }
}

watch(() => route.path, () => { if (MODULE_CONFIG_ROUTES[route.path]) load() })
onMounted(load)
</script>

<template>
  <div class="space-y-5">
    <PageHeader :title="title" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="initialized">
      <div v-if="!hasBackendSection" class="space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>{{ title }}</CardTitle>
            <CardDescription>
              This module has no configuration settings on the current backend version — the
              configuration section is not defined in resources/var/config.json.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Alert>
              <AlertDescription>
                Nothing to configure here yet. All other module pages of this section are available
                from the sidebar / module menu.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>

      <div v-else class="grid gap-5 lg:grid-cols-[220px_1fr]">
        <ModuleConfigSidebar v-if="sidebarItems.length > 1" :sections="sidebarItems" />
        <form class="space-y-5" @submit.prevent="save">
          <Card>
            <CardHeader>
              <CardTitle>{{ title }} settings</CardTitle>
              <CardDescription>Configure {{ title }} options ({{ def.section }} section).</CardDescription>
            </CardHeader>
            <CardContent class="space-y-5">
              <Alert v-if="loadError" variant="destructive">
                <AlertDescription>{{ loadError }}</AlertDescription>
              </Alert>
              <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                <template v-for="f in fields" :key="f.n">
                  <div v-if="f.t === 'switch'" class="flex items-center gap-2 pt-1">
                    <Switch :id="f.n" :checked="!!form[f.n]" @update:checked="(v) => (form[f.n] = v)" />
                    <Label :for="f.n">{{ f.l }}</Label>
                  </div>
                  <div v-else class="space-y-1.5">
                    <Label :for="f.n">{{ f.l }}</Label>
                    <Textarea
                      v-if="f.t === 'textarea'"
                      :id="f.n"
                      v-model="form[f.n]"
                      rows="3"
                    />
                    <select
                      v-else-if="f.t === 'select'"
                      :id="f.n"
                      v-model="form[f.n]"
                      class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="" disabled>{{ f.l }}</option>
                      <option v-for="o in listFor(f)" :key="o.value" :value="o.value">{{ o.label }}</option>
                    </select>
                    <Input
                      v-else
                      :id="f.n"
                      v-model="form[f.n]"
                      :type="f.t === 'number' ? 'number' : (f.t === 'password' ? 'password' : 'text')"
                    />
                    <p v-if="f.t === 'password'" class="text-xs text-muted-foreground">
                      Stored value is masked — leave as-is to keep it, clear to remove.
                    </p>
                  </div>
                </template>
              </div>
              <p v-if="submitError" class="text-sm text-destructive">{{ submitError }}</p>
            </CardContent>
          </Card>
          <div class="flex justify-end gap-3">
            <Button type="submit" :disabled="processing">{{ processing ? 'Saving…' : 'Save' }}</Button>
          </div>
        </form>
      </div>
    </ParentTransition>
  </div>
</template>

<script setup>
// Timetable view — GET app/academic/timetables?batches= then
// GET app/academic/timetables/{uuid}?detail=1 -> days -> sessions -> allotments.
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import http from '@/lib/http'

const route = useRoute()
const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const batches = ref([])
const timetables = ref([])
const criteria = ref({ batch: '' })
const selected = ref(null)
const detail = ref(null)

onMounted(async () => {
  try {
    const { data } = await http.get('/app/academic/batches', { params: { all: 1 } })
    batches.value = (Array.isArray(data) ? data : data?.data || []).map((b) => ({ value: b.uuid, label: b.name }))
  } catch { /* empty */ }
  initialized.value = true
})

async function loadTimetables() {
  if (!criteria.value.batch) return
  loading.value = true
  detail.value = null
  selected.value = null
  error.value = ''
  try {
    const { data } = await http.get('/app/academic/timetables', { params: { batches: criteria.value.batch, all: 1 } })
    timetables.value = Array.isArray(data) ? data : (data?.data || [])
    if (timetables.value.length === 1) await openDetail(timetables.value[0])
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not load timetables'
  } finally {
    loading.value = false
  }
}

async function openDetail(t) {
  selected.value = t
  error.value = ''
  try {
    const { data } = await http.get(`/app/academic/timetables/${t.uuid}`, { params: { detail: 1 } })
    detail.value = data
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not load the timetable detail'
  }
}
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Timetable" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="initialized">
      <div class="space-y-5">
        <Card>
          <CardContent class="space-y-4 pt-5">
            <Alert v-if="error" variant="destructive">
              <AlertDescription>{{ error }}</AlertDescription>
            </Alert>
            <div class="grid items-end gap-4 md:grid-cols-3">
              <div class="space-y-1.5">
                <Label>Batch <span class="text-destructive">*</span></Label>
                <select v-model="criteria.batch" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm">
                  <option value="" disabled>Select batch</option>
                  <option v-for="b in batches" :key="b.value" :value="b.value">{{ b.label }}</option>
                </select>
              </div>
              <Button :disabled="loading" @click="loadTimetables">{{ loading ? 'Loading…' : 'Show' }}</Button>
            </div>
            <div v-if="timetables.length > 1" class="flex flex-wrap gap-2">
              <Button
                v-for="t in timetables"
                :key="t.uuid"
                size="sm"
                :variant="selected?.uuid === t.uuid ? 'default' : 'outline'"
                @click="openDetail(t)"
              >
                {{ t.room?.name || t.effective_date || t.uuid }}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card v-if="detail">
          <CardHeader>
            <CardTitle>Weekly timetable</CardTitle>
            <CardDescription v-if="detail.batch?.name">{{ detail.batch.name }}</CardDescription>
          </CardHeader>
          <CardContent class="overflow-x-auto">
            <table class="w-full border-collapse text-sm">
              <thead>
                <tr class="border-b bg-muted/40">
                  <th class="px-3 py-2 text-left font-medium">Day</th>
                  <th v-for="d in detail.days || []" :key="d.value" class="px-3 py-2 text-left font-medium">
                    {{ d.label }}{{ d.is_holiday ? ' (holiday)' : '' }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(s, si) in (detail.days?.[0]?.sessions || [])" :key="si" class="border-b last:border-b-0">
                  <td class="px-3 py-2 font-medium text-muted-foreground">{{ s.label || s.name || `Session ${si + 1}` }}</td>
                  <td v-for="d in detail.days || []" :key="d.value + '_' + si" class="px-3 py-2">
                    <div v-for="(a, ai) in (d.sessions?.[si]?.allotments || [])" :key="ai" class="text-xs">
                      {{ a.subject?.name || a.subject?.title || '—' }}
                      <span v-if="a.employee?.name" class="block text-muted-foreground">{{ a.employee.name }}</span>
                      <span v-if="a.room?.name" class="block text-muted-foreground">{{ a.room.name }}</span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <p v-if="!(detail.days?.length)" class="py-6 text-center text-sm text-muted-foreground">No allotments yet.</p>
          </CardContent>
        </Card>
      </div>
    </ParentTransition>
  </div>
</template>

<script setup>
// Student timesheet (clock in / out) — contract: GET app/student/timesheet/check
// -> { has_timesheet, timesheet:{clock_in, clock_out}, timesheets:[...] };
// POST app/student/timesheet/clock { type: 'in'|'out' }.
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import http from '@/lib/http'
import { displayValue } from '@/lib/helpers'
import Swal from 'sweetalert2'

const route = useRoute()
const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const hasTimesheet = ref(false)
const timesheet = ref(null)
const timesheets = ref([])

async function load() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await http.get('/app/student/timesheet/check')
    hasTimesheet.value = !!data?.has_timesheet
    timesheet.value = data?.timesheet || null
    timesheets.value = Array.isArray(data?.timesheets) ? data.timesheets : []
  } catch (e) {
    error.value = e?.response?.data?.message
      || (e?.response?.status ? `could not load (HTTP ${e.response.status})` : 'could not load (timesheet may be disabled for students)')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

async function clock(type) {
  try {
    const { data } = await http.post('/app/student/timesheet/clock', { type })
    hasTimesheet.value = !!data?.has_timesheet
    timesheet.value = data?.timesheet || null
    timesheets.value = Array.isArray(data?.timesheets) ? data.timesheets : timesheets.value
    Swal.fire({ icon: 'success', title: type === 'in' ? 'Clocked in' : 'Clocked out', toast: true, position: 'top-end', timer: 2500, showConfirmButton: false })
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not clock'
  }
}

onMounted(load)
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="My Timesheet" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="initialized">
      <div class="space-y-5">
        <Card class="mx-auto max-w-lg">
          <CardHeader>
            <CardTitle>Clock in / out</CardTitle>
            <CardDescription>{{ hasTimesheet ? `Clocked in at ${timesheet?.clock_in || '—'}${timesheet?.clock_out ? `, out at ${timesheet.clock_out}` : ''}` : 'You have not clocked in today.' }}</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <Alert v-if="error" variant="destructive">
              <AlertDescription>{{ error }}</AlertDescription>
            </Alert>
            <div class="flex justify-center gap-3">
              <Button :disabled="hasTimesheet" @click="clock('in')">Clock in</Button>
              <Button variant="outline" :disabled="!hasTimesheet || !!timesheet?.clock_out" @click="clock('out')">Clock out</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Recent timesheets</CardTitle></CardHeader>
          <CardContent class="space-y-2">
            <div v-for="t in timesheets" :key="t.uuid" class="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
              <span>{{ displayValue(t.date) }}</span>
              <span class="text-muted-foreground">{{ t.in_at_time || '—' }} → {{ t.out_at_time || '—' }}</span>
            </div>
            <p v-if="!timesheets.length" class="py-4 text-center text-sm text-muted-foreground">No records yet.</p>
          </CardContent>
        </Card>
      </div>
    </ParentTransition>
  </div>
</template>

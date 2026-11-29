<script setup>
// Attendance QR code — POST app/attendance/qr-code returns a QR data-URI for
// the signed-in user (student admission code / rotating token / employee code).
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import http from '@/lib/http'

const route = useRoute()
const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const qr = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await http.post('/app/attendance/qr-code')
    qr.value = typeof data === 'string' ? data : (data?.qr_code || data?.image || data?.qr || '')
  } catch (e) {
    error.value = e?.response?.data?.message || (e?.response?.status ? `could not load (HTTP ${e.response.status})` : 'could not load the QR code')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

onMounted(load)
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Attendance QR Code" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="initialized">
      <Card class="mx-auto max-w-md">
        <CardHeader>
          <CardTitle>Your attendance QR code</CardTitle>
          <CardDescription>Show this code to the attendance assistant to mark your attendance.</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4 text-center">
          <Alert v-if="error" variant="destructive">
            <AlertDescription>{{ error }}</AlertDescription>
          </Alert>
          <img v-if="qr && qr.startsWith('data:')" :src="qr" class="mx-auto rounded-md border p-2" alt="Attendance QR code">
          <img v-else-if="qr" :src="qr" class="mx-auto rounded-md border p-2" alt="Attendance QR code">
          <p v-else class="text-sm text-muted-foreground">No QR code available for your account.</p>
          <Button variant="outline" size="sm" :disabled="loading" @click="load">Refresh</Button>
        </CardContent>
      </Card>
    </ParentTransition>
  </div>
</template>

<script setup>
// Bulk upload action — contract: GET app/bulk-upload/action/pre-requisite ->
// { actions: [{label, value}] }; POST app/bulk-upload/action multipart
// { action, file, validate?: bool }.
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Checkbox } from '@/components/ui/checkbox'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import http from '@/lib/http'
import Swal from 'sweetalert2'

const route = useRoute()
const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const actions = ref([])
const form = ref({ action: '', file: null, validate: true })

onMounted(async () => {
  try {
    const { data } = await http.get('/app/bulk-upload/action/pre-requisite')
    actions.value = Array.isArray(data?.actions) ? data.actions : []
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not load actions'
  }
  initialized.value = true
})

async function submit() {
  if (!form.value.action || !form.value.file) {
    error.value = 'Select an action and a file.'
    return
  }
  loading.value = true
  error.value = ''
  try {
    const fd = new FormData()
    fd.append('action', form.value.action)
    fd.append('file', form.value.file)
    if (form.value.validate) fd.append('validate', 1)
    const { data } = await http.post('/app/bulk-upload/action', fd)
    Swal.fire({ icon: 'success', title: data?.message || 'Done', timer: 3500, showConfirmButton: false })
  } catch (e) {
    error.value = e?.response?.data?.message || 'upload failed'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Bulk Upload" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="initialized">
      <Card class="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle>Bulk upload action</CardTitle>
          <CardDescription>Run a bulk maintenance action (admin only).</CardDescription>
        </CardHeader>
        <CardContent class="space-y-4">
          <Alert v-if="error" variant="destructive">
            <AlertDescription>{{ error }}</AlertDescription>
          </Alert>
          <div class="space-y-1.5">
            <Label>Action</Label>
            <select v-model="form.action" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm">
              <option value="" disabled>Select action</option>
              <option v-for="a in actions" :key="a.value" :value="a.value">{{ a.label }}</option>
            </select>
          </div>
          <div class="space-y-1.5">
            <Label>File</Label>
            <input
              type="file"
              class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm"
              @change="(e) => (form.file = e.target.files?.[0] || null)"
            >
          </div>
          <div class="flex items-center gap-2">
            <Checkbox id="validate" :checked="form.validate" @update:checked="(v) => (form.validate = v)" />
            <Label for="validate">Validate only (do not import yet)</Label>
          </div>
          <div class="flex justify-end">
            <Button :disabled="loading" @click="submit">{{ loading ? 'Uploading…' : 'Upload' }}</Button>
          </div>
        </CardContent>
      </Card>
    </ParentTransition>
  </div>
</template>

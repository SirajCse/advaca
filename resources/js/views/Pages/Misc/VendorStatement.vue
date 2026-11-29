<script setup>
// Vendor statement — GET app/inventory/vendors/{vendor}/statement with
// start_date/end_date; rows: {code_number, date, type, amount, balance}.
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import http from '@/lib/http'
import { displayValue } from '@/lib/helpers'

const route = useRoute()
const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const vendors = ref([])
const criteria = ref({ vendor: '', start_date: '', end_date: '' })
const rows = ref([])
const meta = ref({})
const hasFetched = ref(false)

onMounted(async () => {
  try {
    const { data } = await http.get('/app/inventory/vendors', { params: { all: 1 } })
    vendors.value = (Array.isArray(data) ? data : data?.data || []).map((v) => ({ value: v.uuid, label: v.name }))
  } catch { /* empty */ }
  initialized.value = true
})

async function run() {
  if (!criteria.value.vendor) {
    error.value = 'Select a vendor.'
    return
  }
  loading.value = true
  error.value = ''
  try {
    const { data } = await http.get(`/app/inventory/vendors/${criteria.value.vendor}/statement`, {
      params: { start_date: criteria.value.start_date || undefined, end_date: criteria.value.end_date || undefined },
    })
    rows.value = Array.isArray(data?.data) ? data.data : []
    meta.value = data?.meta || {}
    hasFetched.value = true
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not load statement'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Vendor Statement" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="initialized">
      <div class="space-y-5">
        <Card>
          <CardHeader>
            <CardTitle>Vendor statement</CardTitle>
            <CardDescription v-if="meta.title">{{ meta.title }}</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <Alert v-if="error" variant="destructive">
              <AlertDescription>{{ error }}</AlertDescription>
            </Alert>
            <div class="grid gap-4 md:grid-cols-4">
              <div class="space-y-1.5">
                <Label>Vendor <span class="text-destructive">*</span></Label>
                <select v-model="criteria.vendor" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm">
                  <option value="" disabled>Select vendor</option>
                  <option v-for="v in vendors" :key="v.value" :value="v.value">{{ v.label }}</option>
                </select>
              </div>
              <div class="space-y-1.5">
                <Label>Start Date</Label>
                <input v-model="criteria.start_date" type="date" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm">
              </div>
              <div class="space-y-1.5">
                <Label>End Date</Label>
                <input v-model="criteria.end_date" type="date" class="flex h-9 w-full rounded-md border border-input bg-white px-3 py-1 text-sm">
              </div>
              <div class="flex items-end">
                <Button :disabled="loading" @click="run">{{ loading ? 'Loading…' : 'Generate' }}</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card v-if="hasFetched">
          <CardContent class="space-y-3 pt-5">
            <div v-if="meta.opening_balance !== undefined" class="text-sm text-muted-foreground">
              Opening balance: {{ displayValue(meta.opening_balance) }} · Final balance: {{ displayValue(meta.final_balance) }}
            </div>
            <div class="overflow-x-auto">
              <table class="w-full border-collapse text-sm">
                <thead>
                  <tr class="border-b bg-muted/40 text-left">
                    <th class="px-3 py-2 font-medium">#</th>
                    <th class="px-3 py-2 font-medium">Code</th>
                    <th class="px-3 py-2 font-medium">Date</th>
                    <th class="px-3 py-2 font-medium">Type</th>
                    <th class="px-3 py-2 font-medium">Amount</th>
                    <th class="px-3 py-2 font-medium">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(row, ri) in rows" :key="row.uuid || ri" class="border-b last:border-b-0">
                    <td class="px-3 py-2 text-muted-foreground">{{ ri + 1 }}</td>
                    <td class="px-3 py-2">{{ row.code_number }}</td>
                    <td class="px-3 py-2">{{ displayValue(row.date) }}</td>
                    <td class="px-3 py-2">{{ row.type }}</td>
                    <td class="px-3 py-2">{{ displayValue(row.amount) }}</td>
                    <td class="px-3 py-2">{{ displayValue(row.balance) }}</td>
                  </tr>
                </tbody>
              </table>
              <p v-if="!rows.length" class="py-6 text-center text-sm text-muted-foreground">No transactions in this range.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </ParentTransition>
  </div>
</template>

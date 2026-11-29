<script setup>
// Task dashboard — recent tasks (GET app/tasks) with quick links into the
// Task module (/tasks list, config).
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import http from '@/lib/http'
import { displayValue } from '@/lib/helpers'

const router = useRouter()
const route = useRoute()
const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const rows = ref([])

async function load() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await http.get('/app/tasks', { params: { per_page: 10, current_page: 1 } })
    rows.value = Array.isArray(data?.data) ? data.data : []
  } catch (e) {
    error.value = e?.response?.data?.message || (e?.response?.status ? `could not load (HTTP ${e.response.status})` : 'could not load')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

onMounted(load)
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Task Dashboard" :navs="route.meta.navs || []">
      <template #default>
        <Button variant="outline" size="sm" @click="router.push('/tasks')">All tasks</Button>
        <Button variant="outline" size="sm" @click="router.push('/tasks/create')">New task</Button>
      </template>
    </PageHeader>
    <ParentTransition :visibility="initialized">
      <Card>
        <CardHeader>
          <CardTitle>Recent tasks</CardTitle>
        </CardHeader>
        <CardContent class="space-y-2">
          <Alert v-if="error" variant="destructive">
            <AlertDescription>{{ error }}</AlertDescription>
          </Alert>
          <div v-if="!rows.length && !loading" class="py-8 text-center text-sm text-muted-foreground">No tasks yet.</div>
          <button
            v-for="t in rows"
            :key="t.uuid"
            type="button"
            class="flex w-full items-center gap-3 rounded-lg border p-3 text-left hover:bg-accent"
            @click="router.push(`/tasks/${t.uuid}`)"
          >
            <div class="min-w-0 flex-1">
              <p class="truncate font-medium">{{ t.title || t.name }}</p>
              <p class="text-xs text-muted-foreground">{{ displayValue(t.created_at) }}</p>
            </div>
            <Badge v-if="t.category" variant="secondary" class="font-normal">{{ t.category }}</Badge>
            <Badge v-if="t.priority" variant="outline" class="font-normal">{{ t.priority }}</Badge>
          </button>
        </CardContent>
      </Card>
    </ParentTransition>
  </div>
</template>

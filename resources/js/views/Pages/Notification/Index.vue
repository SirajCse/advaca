<script setup>
// Notifications page (v1.5.17.0) — contract: GET app/notifications (cursor
// pagination), POST app/notifications/{uuid}/mark-as-read,
// POST app/notifications/mark-all-as-read.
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
const unread = ref(0)
const nextCursor = ref(null)

async function load(cursor = null) {
  loading.value = true
  error.value = ''
  try {
    const { data } = await http.get('/app/notifications', { params: cursor ? { cursor } : {} })
    const items = Array.isArray(data?.data) ? data.data : []
    rows.value = cursor ? [...rows.value, ...items] : items
    unread.value = Number(data?.meta?.unread_count ?? 0)
    nextCursor.value = data?.links?.next_cursor ?? data?.meta?.next_cursor ?? null
  } catch (e) {
    error.value = e?.response?.data?.message || (e?.response?.status ? `could not load (HTTP ${e.response.status})` : 'could not load')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

async function markRead(n) {
  try {
    await http.post(`/app/notifications/${n.uuid}/mark-as-read`)
    n.is_read = true
    n.read_at = new Date().toISOString()
    unread.value = Math.max(0, unread.value - 1)
  } catch { /* ignore */ }
}

async function markAll() {
  try {
    await http.post('/app/notifications/mark-all-as-read')
    rows.value.forEach((n) => { n.is_read = true })
    unread.value = 0
  } catch { /* ignore */ }
}

function open(n) {
  if (!n.is_read) markRead(n)
  if (n.link?.is_clickable && n.link?.route?.name) {
    try {
      router.push({ name: n.link.route.name, params: n.link.route.params || {} })
      return
    } catch { /* fall through */ }
  }
}

onMounted(() => load())
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Notifications" :navs="route.meta.navs || []">
      <template #default>
        <Button variant="outline" size="sm" :disabled="!unread" @click="markAll">Mark all as read</Button>
      </template>
    </PageHeader>
    <ParentTransition :visibility="initialized">
      <Card>
        <CardHeader>
          <CardTitle>{{ unread }} unread</CardTitle>
        </CardHeader>
        <CardContent class="space-y-3">
          <Alert v-if="error" variant="destructive">
            <AlertDescription>{{ error }}</AlertDescription>
          </Alert>
          <div v-if="!rows.length && !loading" class="py-8 text-center text-sm text-muted-foreground">No notifications yet.</div>
          <button
            v-for="n in rows"
            :key="n.uuid"
            type="button"
            class="flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-colors hover:bg-accent"
            :class="n.is_read ? 'opacity-70' : 'bg-primary/5 border-primary/30'"
            @click="open(n)"
          >
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-2">
                <span class="font-medium">{{ n.subject }}</span>
                <Badge v-if="!n.is_read" variant="default">new</Badge>
                <Badge v-if="n.type?.label" variant="secondary" class="font-normal">{{ n.type.label }}</Badge>
              </div>
              <p class="mt-1 line-clamp-2 text-sm text-muted-foreground" v-html="n.content" />
              <p class="mt-1 text-xs text-muted-foreground">{{ displayValue(n.created_at) }}</p>
            </div>
          </button>
          <div v-if="loading" class="py-4 text-center text-sm text-muted-foreground">Loading…</div>
          <div v-else-if="nextCursor" class="flex justify-center pt-2">
            <Button variant="outline" size="sm" @click="load(nextCursor)">Load more</Button>
          </div>
        </CardContent>
      </Card>
    </ParentTransition>
  </div>
</template>

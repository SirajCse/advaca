<script setup>
// Home — the post feed (contract: GET app/posts cursor feed,
// POST app/posts {content}, POST app/posts/{uuid}/pin|unpin).
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import MarkdownContent from '@/views/Components/MarkdownContent.vue'
import http from '@/lib/http'
import { displayValue } from '@/lib/helpers'
import Swal from 'sweetalert2'

const route = useRoute()
const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const posts = ref([])
const nextCursor = ref(null)
const newContent = ref('')
const posting = ref(false)

async function load(cursor = null) {
  loading.value = true
  error.value = ''
  try {
    const { data } = await http.get('/app/posts', { params: cursor ? { cursor } : {} })
    const items = Array.isArray(data?.data) ? data.data : []
    posts.value = cursor ? [...posts.value, ...items] : items
    nextCursor.value = data?.links?.next_cursor ?? data?.meta?.next_cursor ?? null
  } catch (e) {
    error.value = e?.response?.data?.message || (e?.response?.status ? `could not load (HTTP ${e.response.status})` : 'could not load')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

async function createPost() {
  if (!newContent.value.trim()) return
  posting.value = true
  try {
    const { data } = await http.post('/app/posts', { content: newContent.value })
    if (data?.post) posts.value.unshift(data.post)
    newContent.value = ''
    Swal.fire({ icon: 'success', title: 'Posted', toast: true, position: 'top-end', timer: 2500, showConfirmButton: false })
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not post'
  } finally {
    posting.value = false
  }
}

async function togglePin(post) {
  try {
    await http.post(`/app/posts/${post.uuid}/${post.is_pinned ? 'unpin' : 'pin'}`)
    post.is_pinned = !post.is_pinned
  } catch { /* ignore */ }
}

onMounted(() => load())
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Home" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="initialized">
      <div class="mx-auto max-w-3xl space-y-5">
        <Card>
          <CardContent class="pt-5">
            <Textarea v-model="newContent" rows="3" placeholder="What's on your mind?" />
            <div class="mt-3 flex justify-end">
              <Button :disabled="posting || !newContent.trim()" @click="createPost">
                {{ posting ? 'Posting…' : 'Post' }}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Alert v-if="error" variant="destructive">
          <AlertDescription>{{ error }}</AlertDescription>
        </Alert>

        <div v-if="!posts.length && !loading" class="py-10 text-center text-sm text-muted-foreground">No posts yet.</div>

        <Card v-for="post in posts" :key="post.uuid">
          <CardHeader class="pb-2">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <CardTitle class="text-base">{{ post.user?.name || post.author?.name || 'Member' }}</CardTitle>
                <Badge v-if="post.is_pinned" variant="secondary">pinned</Badge>
              </div>
              <div class="flex items-center gap-2 text-xs text-muted-foreground">
                {{ displayValue(post.created_at) }}
                <Button variant="ghost" size="sm" @click="togglePin(post)">{{ post.is_pinned ? 'Unpin' : 'Pin' }}</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent class="space-y-3">
            <MarkdownContent :content="post.content_original || post.content || ''" />
            <div v-if="post.images?.length" class="flex flex-wrap gap-2">
              <img v-for="img in post.images" :key="img.uuid" :src="img.thumbnail || img.url" class="h-32 rounded-md border object-cover" alt="">
            </div>
            <p v-if="post.comments?.length" class="text-xs text-muted-foreground">{{ post.comments.length }} comment(s)</p>
          </CardContent>
        </Card>

        <div v-if="loading" class="py-4 text-center text-sm text-muted-foreground">Loading…</div>
        <div v-else-if="nextCursor" class="flex justify-center">
          <Button variant="outline" size="sm" @click="load(nextCursor)">Load more</Button>
        </div>
      </div>
    </ParentTransition>
  </div>
</template>

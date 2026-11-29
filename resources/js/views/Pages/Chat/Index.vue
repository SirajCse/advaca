<script setup>
// Chat page (v1.5.17.0) — contracts from routes/chat.php:
//   GET app/chat (threads), GET app/chat/{chat}/messages (cursor),
//   POST app/chat/{chat}/messages {content}, POST app/chat {participants}.
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import http from '@/lib/http'
import { displayValue } from '@/lib/helpers'

const route = useRoute()
const router = useRouter()

const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const chats = ref([])
const activeChat = ref(null)
const messages = ref([])
const newMessage = ref('')
const sending = ref(false)

async function loadChats() {
  loading.value = true
  error.value = ''
  try {
    const { data } = await http.get('/app/chat')
    chats.value = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : [])
  } catch (e) {
    error.value = e?.response?.data?.message || (e?.response?.status ? `could not load chats (HTTP ${e.response.status})` : 'could not load chats (chat feature may be disabled)')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

async function openChat(chat) {
  activeChat.value = chat
  router.replace({ path: `/chat/${chat.uuid}` })
  try {
    const { data } = await http.get(`/app/chat/${chat.uuid}/messages`)
    messages.value = Array.isArray(data?.data) ? [...data.data].reverse() : []
    await http.post(`/app/chat/${chat.uuid}/read`).catch(() => {})
    chat.unread_count = 0
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not load messages'
  }
}

async function send() {
  if (!newMessage.value.trim() || !activeChat.value) return
  sending.value = true
  try {
    const { data } = await http.post(`/app/chat/${activeChat.value.uuid}/messages`, { content: newMessage.value, type: 'text' })
    messages.value.push(data)
    newMessage.value = ''
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not send'
  } finally {
    sending.value = false
  }
}

onMounted(async () => {
  await loadChats()
  if (route.params.uuid) {
    const found = chats.value.find((c) => c.uuid === route.params.uuid)
    if (found) openChat(found)
    else {
      // deep link to a chat not in the first page — load it directly
      openChat({ uuid: route.params.uuid })
    }
  }
})

watch(() => route.params.uuid, (nv) => {
  if (nv && (!activeChat.value || activeChat.value.uuid !== nv)) {
    openChat(chats.value.find((c) => c.uuid === nv) || { uuid: nv })
  }
})
</script>

<template>
  <div class="space-y-5">
    <PageHeader title="Chat" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="initialized">
      <Alert v-if="error" variant="destructive">
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>
      <div class="grid gap-5 md:grid-cols-[280px_1fr]">
        <Card class="h-fit">
          <CardHeader class="pb-2">
            <CardTitle class="text-sm">Conversations</CardTitle>
          </CardHeader>
          <CardContent class="space-y-1 p-2">
            <div v-if="!chats.length && !loading" class="px-3 py-6 text-center text-sm text-muted-foreground">No conversations yet.</div>
            <button
              v-for="c in chats"
              :key="c.uuid"
              type="button"
              class="flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
              :class="activeChat?.uuid === c.uuid ? 'bg-accent' : ''"
              @click="openChat(c)"
            >
              <img :src="c.avatar || '/images/male.png'" class="h-8 w-8 rounded-full object-cover" alt="">
              <span class="min-w-0 flex-1">
                <span class="block truncate font-medium">{{ c.name }}</span>
                <span v-if="c.latest_message" class="block truncate text-xs text-muted-foreground">{{ c.latest_message.content }}</span>
              </span>
              <Badge v-if="c.unread_count" variant="default">{{ c.unread_count }}</Badge>
            </button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader v-if="activeChat" class="pb-2">
            <CardTitle class="text-base">{{ activeChat.name || 'Conversation' }}</CardTitle>
          </CardHeader>
          <CardContent class="flex h-[480px] flex-col">
            <div v-if="!activeChat" class="flex flex-1 items-center justify-center text-sm text-muted-foreground">Select a conversation.</div>
            <template v-else>
              <div class="flex-1 space-y-2 overflow-y-auto p-1">
                <div
                  v-for="(m, mi) in messages"
                  :key="m.uuid || mi"
                  class="max-w-[75%] rounded-lg border px-3 py-2 text-sm"
                  :class="m.is_sent ? 'ml-auto bg-primary text-primary-foreground' : 'bg-muted'"
                >
                  <p class="whitespace-pre-wrap">{{ m.content }}</p>
                  <p class="mt-1 text-right text-[10px] opacity-70">{{ displayValue(m.created_at) }}</p>
                </div>
                <div v-if="!messages.length" class="flex h-full items-center justify-center text-sm text-muted-foreground">No messages yet — say hello.</div>
              </div>
              <form class="mt-3 flex gap-2" @submit.prevent="send">
                <Input v-model="newMessage" placeholder="Type a message…" />
                <Button type="submit" :disabled="sending || !newMessage.trim()">Send</Button>
              </form>
            </template>
          </CardContent>
        </Card>
      </div>
    </ParentTransition>
  </div>
</template>

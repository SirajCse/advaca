<script setup>
// Task detail (v1.5.17.0) — tabs: General (task info + status/favorite),
// Checklists (toggle / add / remove), Members (add / remove).
// Contracts: GET app/tasks/{uuid}; app/tasks/{uuid}/checklists[/{uuid}[/status]];
// app/tasks/{uuid}/members[/{uuid}]; POST app/tasks/{uuid}/status|favorite.
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import { tasks, tasksTaskChecklists, tasksTaskMembers, tasksStatus, tasksFavorite, tasksByIdChecklistsByIdStatusToggleStatus } from '@/api/tasks'
import { displayValue } from '@/lib/helpers'
import Swal from 'sweetalert2'

const route = useRoute()
const router = useRouter()

const initialized = ref(false)
const loading = ref(false)
const error = ref('')
const task = ref(null)
const checklists = ref([])
const members = ref([])
const newChecklist = ref('')
const newMember = ref('')
const saving = ref(false)

function statusVal(t) {
  const s = t?.status
  return typeof s === 'object' ? (s?.value ?? s?.name ?? '') : String(s ?? '')
}

async function load() {
  loading.value = true
  error.value = ''
  const uuid = route.params.uuid
  try {
    const { data } = await tasks.show(uuid)
    task.value = data?.task || data
    const [cl, mb] = await Promise.all([
      tasksTaskChecklists.index(uuid).catch(() => ({ data: [] })),
      tasksTaskMembers.index(uuid).catch(() => ({ data: [] })),
    ])
    checklists.value = Array.isArray(cl.data?.data) ? cl.data.data : (Array.isArray(cl.data) ? cl.data : [])
    members.value = Array.isArray(mb.data?.data) ? mb.data.data : (Array.isArray(mb.data) ? mb.data : [])
  } catch (e) {
    error.value = e?.response?.data?.message || (e?.response?.status ? `could not load (HTTP ${e.response.status})` : 'could not load the task')
  } finally {
    loading.value = false
    initialized.value = true
  }
}

async function setStatus(status) {
  saving.value = true
  try {
    await tasksStatus(route.params.uuid, { status })
    task.value.status = status
    Swal.fire({ icon: 'success', title: 'Status updated', toast: true, position: 'top-end', timer: 2500, showConfirmButton: false })
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not update status'
  } finally {
    saving.value = false
  }
}

async function toggleFavorite() {
  try {
    await tasksFavorite(route.params.uuid, { favorite: !task.value?.is_favorite })
    task.value.is_favorite = !task.value?.is_favorite
  } catch { /* ignore */ }
}

async function addChecklist() {
  if (!newChecklist.value.trim()) return
  try {
    const { data } = await tasksTaskChecklists.store(route.params.uuid, { name: newChecklist.value })
    checklists.value.push(data?.checklist || { uuid: `cl-${Date.now()}`, name: newChecklist.value, is_completed: false })
    newChecklist.value = ''
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not add checklist item'
  }
}

async function toggleChecklist(item) {
  try {
    await tasksByIdChecklistsByIdStatusToggleStatus(route.params.uuid, item.uuid, { is_completed: !item.is_completed })
    item.is_completed = !item.is_completed
  } catch { /* ignore */ }
}

async function removeChecklist(item) {
  try {
    await tasksTaskChecklists.destroy(route.params.uuid, item.uuid)
    checklists.value = checklists.value.filter((c) => c.uuid !== item.uuid)
  } catch { /* ignore */ }
}

async function addMember() {
  if (!newMember.value.trim()) return
  try {
    await tasksTaskMembers.store(route.params.uuid, { employee: newMember.value })
    members.value.push({ uuid: `mb-${Date.now()}`, name: newMember.value })
    newMember.value = ''
  } catch (e) {
    error.value = e?.response?.data?.message || 'could not add member'
  }
}

async function removeMember(m) {
  try {
    await tasksTaskMembers.destroy(route.params.uuid, m.uuid)
    members.value = members.value.filter((x) => x.uuid !== m.uuid)
  } catch { /* ignore */ }
}

onMounted(load)
watch(() => route.params.uuid, () => { if (route.params.uuid && route.path.startsWith('/tasks/')) load() })
</script>

<template>
  <div class="space-y-5">
    <PageHeader :title="task?.title || task?.name || 'Task'" :navs="route.meta.navs || []">
      <template #default>
        <Button variant="outline" size="sm" @click="router.push('/tasks')">All tasks</Button>
      </template>
    </PageHeader>
    <ParentTransition :visibility="initialized">
      <Alert v-if="error" variant="destructive">
        <AlertDescription>{{ error }}</AlertDescription>
      </Alert>
      <div v-if="task">
        <div class="mb-4 flex flex-wrap items-center gap-2">
          <Badge v-if="task.status" variant="secondary">{{ typeof task.status === 'object' ? task.status.label || task.status.name : task.status }}</Badge>
          <Badge v-if="task.priority" variant="outline">{{ typeof task.priority === 'object' ? task.priority.label || task.priority.name : task.priority }}</Badge>
          <Badge v-if="task.category" variant="outline">{{ typeof task.category === 'object' ? task.category.label || task.category.name : task.category }}</Badge>
          <Button variant="ghost" size="sm" @click="toggleFavorite">{{ task.is_favorite ? 'Unfavorite' : 'Favorite' }}</Button>
          <Button
            v-for="s in ['pending', 'in_progress', 'done']"
            :key="s"
            size="sm"
            :variant="statusVal(task) === s ? 'default' : 'outline'"
            :disabled="saving"
            @click="setStatus(s)"
          >{{ s.replace('_', ' ') }}</Button>
        </div>

        <Tabs default-value="general">
          <TabsList>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="checklists">Checklists ({{ checklists.length }})</TabsTrigger>
            <TabsTrigger value="members">Members ({{ members.length }})</TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card>
              <CardContent class="space-y-3 pt-5 text-sm">
                <p v-if="task.description" class="whitespace-pre-wrap">{{ task.description }}</p>
                <div class="grid gap-2 text-muted-foreground md:grid-cols-2">
                  <p>Start: {{ displayValue(task.start_date) }}</p>
                  <p>End: {{ displayValue(task.end_date) }}</p>
                  <p>Created: {{ displayValue(task.created_at) }}</p>
                  <p v-if="task.code_number">Code: {{ task.code_number }}</p>
                </div>
                <div v-if="task.members?.length" class="pt-2">
                  <p class="mb-1 font-medium text-foreground">Members</p>
                  <div class="flex flex-wrap gap-1">
                    <Badge v-for="m in task.members" :key="m.uuid || m.name" variant="secondary" class="font-normal">{{ m.name }}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="checklists">
            <Card>
              <CardContent class="space-y-3 pt-5">
                <form class="flex gap-2" @submit.prevent="addChecklist">
                  <Input v-model="newChecklist" placeholder="New checklist item…" />
                  <Button type="submit" variant="outline">Add</Button>
                </form>
                <div v-for="c in checklists" :key="c.uuid" class="flex items-center gap-2 rounded-md border px-3 py-2">
                  <Checkbox :checked="!!c.is_completed" @update:checked="() => toggleChecklist(c)" />
                  <span class="flex-1 text-sm" :class="c.is_completed ? 'text-muted-foreground line-through' : ''">{{ c.name }}</span>
                  <Button variant="ghost" size="sm" class="text-destructive" @click="removeChecklist(c)">Remove</Button>
                </div>
                <p v-if="!checklists.length" class="py-4 text-center text-sm text-muted-foreground">No checklist items yet.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="members">
            <Card>
              <CardContent class="space-y-3 pt-5">
                <form class="flex gap-2" @submit.prevent="addMember">
                  <Input v-model="newMember" placeholder="Member name or employee uuid…" />
                  <Button type="submit" variant="outline">Add</Button>
                </form>
                <div v-for="m in members" :key="m.uuid" class="flex items-center gap-2 rounded-md border px-3 py-2 text-sm">
                  <span class="flex-1">{{ m.name || m.employee?.name || m.uuid }}</span>
                  <Button variant="ghost" size="sm" class="text-destructive" @click="removeMember(m)">Remove</Button>
                </div>
                <p v-if="!members.length" class="py-4 text-center text-sm text-muted-foreground">No members assigned.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ParentTransition>
  </div>
</template>

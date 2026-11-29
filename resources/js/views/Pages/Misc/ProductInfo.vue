<script setup>
// Product / license info card — the v5.5.3 backend has no dedicated product
// endpoint; show the running system info from the public config store.
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'
import { useConfigStore } from '@/stores/config'

const route = useRoute()
const config = useConfigStore()
const ready = ref(false)

onMounted(async () => {
  try {
    if (!config.loaded) await config.fetch()
  } catch { /* config already loaded or unavailable */ }
  ready.value = true
})

const appName = config.data?.general?.app_name || config.data?.system?.app_name || 'AdvAca'
</script>

<template>
  <div class="space-y-5">
    <PageHeader :title="route.meta.pageTitle || 'Product'" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="ready">
      <Card class="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle>{{ appName }}</CardTitle>
          <CardDescription>School management platform — Vue 3 SPA front-end for the AdvAca Laravel API (v5.5.3).</CardDescription>
        </CardHeader>
        <CardContent class="space-y-2 text-sm text-muted-foreground">
          <p>Stack: Vue 3 + Vite + Tailwind CSS + shadcn-vue style components + Pinia + vue-router.</p>
          <p>The SPA talks to the untouched Laravel backend under /api/v1 and covers every module route (config, academic, student, finance, exam, employee, resource, transport, calendar, inventory, communication, library, approval, task, helpdesk, and more).</p>
        </CardContent>
      </Card>
    </ParentTransition>
  </div>
</template>

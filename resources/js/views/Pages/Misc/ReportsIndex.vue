<script setup>
// Generic reports hub — renders the report link cards configured on the
// route meta (links: [{label, to, description}]).
import { useRoute, useRouter } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import PageHeader from '@/views/Components/PageHeader.vue'
import ParentTransition from '@/views/Layouts/ParentTransition.vue'

const route = useRoute()
const router = useRouter()

const links = route.meta.reportLinks || []

function open(l) {
  if (l.to) router.push(l.to)
  else if (l.href) window.open(l.href, '_blank')
}
</script>

<template>
  <div class="space-y-5">
    <PageHeader :title="route.meta.pageTitle || 'Reports'" :navs="route.meta.navs || []" />
    <ParentTransition :visibility="true">
      <div v-if="links.length" class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card
          v-for="l in links"
          :key="l.to || l.href"
          class="cursor-pointer transition-colors hover:bg-accent/50"
          @click="open(l)"
        >
          <CardHeader class="pb-2">
            <CardTitle class="text-base">{{ l.label }}</CardTitle>
            <CardDescription v-if="l.description">{{ l.description }}</CardDescription>
          </CardHeader>
          <CardContent>
            <p class="text-xs text-muted-foreground">Open report →</p>
          </CardContent>
        </Card>
      </div>
      <Card v-else>
        <CardContent class="py-8 text-center text-sm text-muted-foreground">
          No reports are configured for this section.
        </CardContent>
      </Card>
    </ParentTransition>
  </div>
</template>

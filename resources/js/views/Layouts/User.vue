<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'
import { useAuthStore } from '@/stores/auth'
import { usePeriodStore } from '@/stores/period'
import AppNavigation from '@/views/Components/AppNavigation.vue'
import MobileSidebar from '@/views/Components/MobileSidebar.vue'
import ProfileDropdown from '@/views/Components/ProfileDropdown.vue'
import NotificationList from '@/views/Components/NotificationList.vue'
import PeriodSelection from '@/views/Components/PeriodSelection.vue'
import { Button } from '@/components/ui/button'
import { CalendarClock, Menu, Moon, Sun } from 'lucide-vue-next'

const theme = useThemeStore()
const auth = useAuthStore()
const periodStore = usePeriodStore()
const router = useRouter()

onMounted(() => theme.apply())

const appName = computed(() => document.title.split(' - ')[0] || 'AdvAca')
const periodLabel = computed(() => {
  if (auth.needsPeriod) return 'Select period'
  return periodStore.currentName || `Period #${auth.currentPeriodId}`
})
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <div class="flex min-h-screen">
      <AppNavigation />
      <MobileSidebar />

      <div class="flex min-h-screen min-w-0 flex-1 flex-col lg:pl-64">
        <header class="sticky top-0 z-30 overflow-hidden border-b bg-card/95 backdrop-blur">
          <div class="flex h-14 min-w-0 items-center gap-3 px-4">
            <Button variant="ghost" size="icon" class="lg:hidden" @click="theme.toggleSidebar">
              <Menu class="h-5 w-5" />
            </Button>
            <div class="hidden min-w-0 truncate text-sm font-medium text-muted-foreground md:block">
              Welcome back, {{ auth.user?.profile?.name || auth.user?.username || 'User' }}
            </div>
            <div class="ml-auto flex min-w-0 items-center gap-1.5">
              <Button
                variant="ghost"
                size="sm"
                class="gap-1.5 text-muted-foreground"
                :class="auth.needsPeriod ? 'border border-amber-400/60 bg-amber-500/10 text-amber-600 dark:text-amber-400' : ''"
                title="Academic period"
                @click="periodStore.openPicker()"
              >
                <CalendarClock class="h-4 w-4" />
                <span class="hidden sm:inline">{{ periodLabel }}</span>
              </Button>
              <Button variant="ghost" size="icon" @click="theme.toggle" :title="theme.dark ? 'Light mode' : 'Dark mode'">
                <Sun v-if="theme.dark" class="h-5 w-5" />
                <Moon v-else class="h-5 w-5" />
              </Button>
              <NotificationList />
              <ProfileDropdown />
            </div>
          </div>
        </header>

        <main class="flex-1 p-4 md:p-6">
          <RouterView />
        </main>

        <footer class="border-t px-6 py-3 text-center text-xs text-muted-foreground">
          Powered by AdvAca
        </footer>
      </div>
    </div>

    <!-- backend rejects every non-whitelisted API call while no academic
         period is selected (UserConfig middleware 422) — force the picker -->
    <PeriodSelection />
  </div>
</template>

<script setup lang="ts">
const colorMode = useColorMode()

const navItems = [
  { label: 'หน้าแรก', to: '/', icon: 'i-lucide-home' },
  { label: 'กิจกรรม', to: '/events', icon: 'i-lucide-calendar-heart' }
]

const toggleDarkMode = () => {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <header class="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-gray-950/80 border-b border-gray-200/50 dark:border-gray-800/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2.5 group">
          <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow">
            <UIcon name="i-lucide-heart-handshake" class="text-white text-lg" />
          </div>
          <span class="text-lg font-bold bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
            VolunteerHub
          </span>
        </NuxtLink>

        <!-- Nav Links (desktop) -->
        <nav class="hidden md:flex items-center gap-1">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-all"
            active-class="!text-indigo-600 dark:!text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50"
          >
            <UIcon :name="item.icon" class="text-base" />
            {{ item.label }}
          </NuxtLink>
        </nav>

        <!-- Right actions -->
        <div class="flex items-center gap-2">
          <UButton
            :icon="colorMode.value === 'dark' ? 'i-lucide-sun' : 'i-lucide-moon'"
            color="neutral"
            variant="ghost"
            size="sm"
            aria-label="Toggle dark mode"
            @click="toggleDarkMode"
          />
          <UButton
            label="เข้าสู่ระบบ"
            icon="i-lucide-log-in"
            size="sm"
            color="primary"
            variant="subtle"
            class="hidden sm:flex"
          />
          <!-- Mobile menu -->
          <UButton
            icon="i-lucide-menu"
            color="neutral"
            variant="ghost"
            size="sm"
            class="md:hidden"
            aria-label="Menu"
          />
        </div>
      </div>
    </div>
  </header>
</template>

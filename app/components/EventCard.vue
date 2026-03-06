<script setup lang="ts">
import type { Event } from '~/composables/useMockData'

defineProps<{
  event: Event
}>()

function formatDate(dateStr: string) {
  const date = new Date(dateStr)
  return date.toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

function getProgressPercent(current: number, max: number) {
  return Math.min((current / max) * 100, 100)
}

function getStatusColor(status: string) {
  switch (status) {
    case 'open': return 'success'
    case 'closed': return 'error'
    case 'completed': return 'info'
    default: return 'neutral'
  }
}

function getStatusLabel(status: string) {
  switch (status) {
    case 'open': return 'เปิดรับสมัคร'
    case 'closed': return 'ปิดรับสมัคร'
    case 'completed': return 'เสร็จสิ้น'
    default: return status
  }
}
</script>

<template>
  <NuxtLink :to="`/events/${event.id}`" class="block group">
    <div class="glass-card rounded-2xl overflow-hidden">
      <!-- Cover Image -->
      <div class="relative h-48 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-indigo-600/30 to-violet-600/30 flex items-center justify-center">
          <UIcon :name="event.category.icon" class="text-5xl text-white/40" />
        </div>

        <!-- Status badge -->
        <div class="absolute top-3 right-3">
          <UBadge
            :label="getStatusLabel(event.status)"
            :color="getStatusColor(event.status)"
            size="sm"
            variant="solid"
          />
        </div>

        <!-- Category badge -->
        <div class="absolute top-3 left-3">
          <div
            class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium text-white backdrop-blur-sm"
            :style="{ backgroundColor: event.category.color + '99' }"
          >
            <UIcon :name="event.category.icon" class="text-xs" />
            {{ event.category.name }}
          </div>
        </div>
      </div>

      <!-- Content -->
      <div class="p-5">
        <h3 class="text-base font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
          {{ event.title }}
        </h3>

        <p class="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
          {{ event.description }}
        </p>

        <!-- Info -->
        <div class="space-y-2 mb-4">
          <div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <UIcon name="i-lucide-map-pin" class="text-indigo-500 text-sm shrink-0" />
            <span class="truncate">{{ event.location }}</span>
          </div>
          <div class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <UIcon name="i-lucide-calendar" class="text-indigo-500 text-sm shrink-0" />
            <span>{{ formatDate(event.startDate) }}</span>
          </div>
        </div>

        <!-- Volunteer progress -->
        <div>
          <div class="flex items-center justify-between text-xs mb-1.5">
            <span class="text-gray-500 dark:text-gray-400">
              <UIcon name="i-lucide-users" class="inline text-xs" />
              {{ event.currentVolunteers }}/{{ event.maxVolunteers }} คน
            </span>
            <span class="font-medium" :class="event.currentVolunteers >= event.maxVolunteers ? 'text-red-500' : 'text-indigo-500'">
              {{ Math.round(getProgressPercent(event.currentVolunteers, event.maxVolunteers)) }}%
            </span>
          </div>
          <div class="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              class="h-full rounded-full transition-all duration-700 ease-out"
              :class="event.currentVolunteers >= event.maxVolunteers ? 'bg-red-500' : 'bg-gradient-to-r from-indigo-500 to-violet-500'"
              :style="{ width: getProgressPercent(event.currentVolunteers, event.maxVolunteers) + '%' }"
            />
          </div>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>

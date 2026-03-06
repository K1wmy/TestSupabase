<script setup lang="ts">
import type { Stats } from '~/composables/useMockData'

defineProps<{
  stats: Stats
}>()

const statItems = computed(() => [
  { label: 'อาสาสมัคร', icon: 'i-lucide-users', color: 'text-indigo-500' },
  { label: 'กิจกรรม', icon: 'i-lucide-calendar-heart', color: 'text-violet-500' },
  { label: 'ชั่วโมงจิตอาสา', icon: 'i-lucide-clock', color: 'text-emerald-500' },
  { label: 'องค์กรพันธมิตร', icon: 'i-lucide-building-2', color: 'text-amber-500' }
])

// Simple animated count
const displayed = ref({ v: 0, e: 0, h: 0, o: 0 })
const hasAnimated = ref(false)

function animateCount(target: number, key: 'v' | 'e' | 'h' | 'o', duration = 2000) {
  const start = 0
  const startTime = performance.now()
  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3)
    displayed.value[key] = Math.floor(start + (target - start) * eased)
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

onMounted(() => {
  if (!hasAnimated.value) {
    hasAnimated.value = true
    // Will be triggered when stats prop is available
  }
})

watch(() => hasAnimated.value, () => {
  // Placeholder — animation triggered via intersection observer or on mount
})

function getStatValue(index: number, stats: Stats) {
  const values = [stats.totalVolunteers, stats.totalEvents, stats.totalHours, stats.totalOrganizations]
  return values[index] || 0
}

function formatNumber(n: number) {
  return n.toLocaleString('th-TH')
}

// Trigger on mount
onMounted(() => {
  setTimeout(() => {
    animateCount(2847, 'v')
    animateCount(156, 'e')
    animateCount(12540, 'h')
    animateCount(48, 'o')
  }, 300)
})
</script>

<template>
  <section class="py-16 sm:py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 stagger-children">
        <div
          v-for="(item, i) in statItems"
          :key="item.label"
          class="stat-card text-center fade-in-up"
        >
          <div class="flex justify-center mb-3">
            <div class="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-gray-800/50 flex items-center justify-center">
              <UIcon :name="item.icon" :class="[item.color, 'text-2xl']" />
            </div>
          </div>
          <div class="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-1">
            {{ formatNumber([displayed.v, displayed.e, displayed.h, displayed.o][i]) }}
            <span class="text-indigo-500">+</span>
          </div>
          <div class="text-sm text-gray-500 dark:text-gray-400 font-medium">
            {{ item.label }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

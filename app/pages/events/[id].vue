<script setup lang="ts">
const route = useRoute()
const { getEventById } = useMockData()

const event = getEventById(route.params.id as string)

if (!event) {
  throw createError({
    statusCode: 404,
    statusMessage: 'ไม่พบกิจกรรมนี้'
  })
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('th-TH', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

function formatTime(dateStr: string) {
  return new Date(dateStr).toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

function getProgressPercent(current: number, max: number) {
  return Math.min((current / max) * 100, 100)
}

const spotsLeft = computed(() => {
  if (!event) return 0
  return event.maxVolunteers - event.currentVolunteers
})

useSeoMeta({
  title: `${event?.title} — VolunteerHub`,
  description: event?.description?.substring(0, 160)
})
</script>

<template>
  <div v-if="event">
    <!-- Cover -->
    <div class="relative h-64 sm:h-80 bg-gradient-to-br from-indigo-600 to-violet-700 overflow-hidden">
      <div class="absolute inset-0 flex items-center justify-center opacity-20">
        <UIcon :name="event.category.icon" class="text-[200px] text-white" />
      </div>
      <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

      <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
        <div class="max-w-4xl mx-auto">
          <div class="flex items-center gap-2 mb-3">
            <div
              class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium text-white backdrop-blur-sm"
              :style="{ backgroundColor: event.category.color + '99' }"
            >
              <UIcon :name="event.category.icon" class="text-sm" />
              {{ event.category.name }}
            </div>
            <UBadge
              v-if="event.status === 'open'"
              label="เปิดรับสมัคร"
              color="success"
              variant="solid"
              size="sm"
            />
            <UBadge
              v-else-if="event.status === 'closed'"
              label="ปิดรับสมัคร"
              color="error"
              variant="solid"
              size="sm"
            />
          </div>
          <h1 class="text-2xl sm:text-4xl font-bold text-white">
            {{ event.title }}
          </h1>
        </div>
      </div>
    </div>

    <!-- Content -->
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- Main Content -->
        <div class="lg:col-span-2">
          <div class="mb-8">
            <h2 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              รายละเอียดกิจกรรม
            </h2>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {{ event.description }}
            </p>
          </div>

          <!-- Info cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div class="glass-card rounded-xl p-4 flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center shrink-0">
                <UIcon name="i-lucide-map-pin" class="text-indigo-600 dark:text-indigo-400" />
              </div>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mb-0.5">สถานที่</p>
                <p class="text-sm font-medium text-gray-900 dark:text-white">{{ event.location }}</p>
              </div>
            </div>

            <div class="glass-card rounded-xl p-4 flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center shrink-0">
                <UIcon name="i-lucide-calendar" class="text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mb-0.5">วันที่</p>
                <p class="text-sm font-medium text-gray-900 dark:text-white">{{ formatDate(event.startDate) }}</p>
              </div>
            </div>

            <div class="glass-card rounded-xl p-4 flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center shrink-0">
                <UIcon name="i-lucide-clock" class="text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mb-0.5">เวลา</p>
                <p class="text-sm font-medium text-gray-900 dark:text-white">
                  {{ formatTime(event.startDate) }} - {{ formatTime(event.endDate) }}
                </p>
              </div>
            </div>

            <div class="glass-card rounded-xl p-4 flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center shrink-0">
                <UIcon name="i-lucide-building-2" class="text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mb-0.5">จัดโดย</p>
                <p class="text-sm font-medium text-gray-900 dark:text-white">{{ event.organizerName }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar -->
        <div class="lg:col-span-1">
          <div class="glass-card rounded-2xl p-6 sticky top-24">
            <h3 class="text-base font-semibold text-gray-900 dark:text-white mb-4">สมัครเข้าร่วม</h3>

            <!-- Progress -->
            <div class="mb-5">
              <div class="flex items-center justify-between text-sm mb-2">
                <span class="text-gray-500 dark:text-gray-400">อาสาสมัคร</span>
                <span class="font-semibold text-gray-900 dark:text-white">{{ event.currentVolunteers }}/{{ event.maxVolunteers }}</span>
              </div>
              <div class="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700"
                  :style="{ width: getProgressPercent(event.currentVolunteers, event.maxVolunteers) + '%' }"
                />
              </div>
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
                <template v-if="spotsLeft > 0">เหลืออีก {{ spotsLeft }} ที่</template>
                <template v-else><span class="text-red-500">เต็มแล้ว</span></template>
              </p>
            </div>

            <UButton
              :label="spotsLeft > 0 ? 'สมัครเข้าร่วม' : 'เต็มแล้ว'"
              :icon="spotsLeft > 0 ? 'i-lucide-hand-heart' : 'i-lucide-x'"
              size="lg"
              block
              :disabled="spotsLeft <= 0"
              class="font-semibold mb-3"
            />

            <UButton
              label="แชร์กิจกรรม"
              icon="i-lucide-share-2"
              size="lg"
              variant="outline"
              color="neutral"
              block
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Back -->
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <UButton
        to="/events"
        label="กลับไปรายการกิจกรรม"
        icon="i-lucide-arrow-left"
        variant="ghost"
        color="neutral"
      />
    </div>
  </div>
</template>

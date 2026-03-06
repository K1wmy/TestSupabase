<script setup lang="ts">
const { events, categories } = useMockData()

const searchQuery = ref('')
const selectedCategory = ref('')

const filteredEvents = computed(() => {
  let result = [...events]

  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(e =>
      e.title.toLowerCase().includes(q)
      || e.description.toLowerCase().includes(q)
      || e.location.toLowerCase().includes(q)
    )
  }

  if (selectedCategory.value) {
    result = result.filter(e => e.category.id === selectedCategory.value)
  }

  return result
})

const categoryOptions = computed(() => [
  { label: 'ทุกหมวดหมู่', value: '' },
  ...categories.map(c => ({ label: c.name, value: c.id }))
])

useSeoMeta({
  title: 'กิจกรรมอาสาสมัคร — VolunteerHub',
  description: 'ค้นหากิจกรรมจิตอาสาที่เปิดรับสมัคร เลือกกิจกรรมที่ใช่แล้วมาร่วมทำดีกัน'
})
</script>

<template>
  <div>
    <!-- Page Header -->
    <section class="bg-gradient-to-br from-indigo-600/5 to-violet-600/5 dark:from-indigo-600/10 dark:to-violet-600/10 py-12 sm:py-16 border-b border-gray-200/50 dark:border-gray-800/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
          กิจกรรมอาสาสมัคร
        </h1>
        <p class="text-gray-500 dark:text-gray-400 text-lg mb-8">
          ค้นหากิจกรรมที่ตรงใจ แล้วมาร่วมสร้างสิ่งดีๆ ให้สังคม
        </p>

        <!-- Filters -->
        <div class="flex flex-col sm:flex-row gap-3">
          <UInput
            v-model="searchQuery"
            icon="i-lucide-search"
            placeholder="ค้นหากิจกรรม..."
            size="lg"
            class="sm:w-80"
          />
          <USelect
            v-model="selectedCategory"
            :items="categoryOptions"
            value-key="value"
            size="lg"
            class="sm:w-48"
          />
        </div>
      </div>
    </section>

    <!-- Events Grid -->
    <section class="py-12 sm:py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div v-if="filteredEvents.length > 0" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          <EventCard
            v-for="event in filteredEvents"
            :key="event.id"
            :event="event"
            class="fade-in-up"
          />
        </div>

        <!-- Empty state -->
        <div v-else class="text-center py-20">
          <div class="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
            <UIcon name="i-lucide-search-x" class="text-3xl text-gray-400" />
          </div>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            ไม่พบกิจกรรม
          </h3>
          <p class="text-gray-500 dark:text-gray-400 mb-6">
            ลองเปลี่ยนคำค้นหาหรือหมวดหมู่ดู
          </p>
          <UButton
            label="ดูกิจกรรมทั้งหมด"
            icon="i-lucide-refresh-cw"
            variant="outline"
            @click="searchQuery = ''; selectedCategory = ''"
          />
        </div>
      </div>
    </section>
  </div>
</template>

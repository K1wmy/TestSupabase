<script setup lang="ts">
const { stats, categories, getFeaturedEvents } = useMockData()
const featuredEvents = getFeaturedEvents()

useSeoMeta({
  title: 'VolunteerHub — แพลตฟอร์มอาสาสมัครเพื่อสังคม',
  description: 'ค้นหากิจกรรมจิตอาสา สมัครเป็นอาสาสมัคร และสร้างการเปลี่ยนแปลงที่ดีให้กับสังคมไทย'
})
</script>

<template>
  <div>
    <!-- Hero -->
    <HeroSection />

    <!-- Stats -->
    <StatsCounter :stats="stats" />

    <!-- Featured Events -->
    <section class="py-16 sm:py-20 bg-gray-50/50 dark:bg-gray-900/30">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between mb-10">
          <div>
            <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              กิจกรรมที่เปิดรับสมัคร
            </h2>
            <p class="text-gray-500 dark:text-gray-400">
              เลือกกิจกรรมที่คุณสนใจ แล้วมาร่วมเป็นส่วนหนึ่งของทีม
            </p>
          </div>
          <UButton
            to="/events"
            label="ดูทั้งหมด"
            trailing-icon="i-lucide-arrow-right"
            variant="ghost"
            color="primary"
            class="hidden sm:flex"
          />
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 stagger-children">
          <EventCard
            v-for="event in featuredEvents"
            :key="event.id"
            :event="event"
            class="fade-in-up"
          />
        </div>

        <div class="mt-8 text-center sm:hidden">
          <UButton
            to="/events"
            label="ดูกิจกรรมทั้งหมด"
            trailing-icon="i-lucide-arrow-right"
            variant="outline"
            color="primary"
          />
        </div>
      </div>
    </section>

    <!-- Categories -->
    <CategoryGrid :categories="categories" />

    <!-- CTA Section -->
    <section class="py-20 sm:py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-700 p-10 sm:p-16 text-center">
          <div class="absolute inset-0 opacity-10">
            <div class="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/20 blur-3xl" />
            <div class="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-white/20 blur-3xl" />
          </div>

          <div class="relative z-10">
            <h2 class="text-2xl sm:text-4xl font-bold text-white mb-4">
              พร้อมที่จะสร้างการเปลี่ยนแปลง?
            </h2>
            <p class="text-indigo-100/80 text-base sm:text-lg mb-8 max-w-xl mx-auto">
              สมัครวันนี้ แล้วเริ่มต้นเส้นทางจิตอาสาของคุณ ทุกก้าวเล็กๆ สร้างความเปลี่ยนแปลงที่ยิ่งใหญ่
            </p>
            <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
              <UButton
                label="สมัครเป็นอาสาสมัคร"
                icon="i-lucide-user-plus"
                size="xl"
                class="bg-white text-indigo-700 hover:bg-indigo-50 font-semibold shadow-xl"
              />
              <UButton
                to="/events"
                label="ดูกิจกรรม"
                icon="i-lucide-search"
                size="xl"
                variant="outline"
                class="border-white/30 text-white hover:bg-white/10 font-semibold"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

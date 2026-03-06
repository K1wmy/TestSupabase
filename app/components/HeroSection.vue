<template>
  <section class="hero-gradient py-24 sm:py-32 lg:py-40 relative">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center max-w-3xl mx-auto">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm mb-6 badge-shimmer">
          <UIcon name="i-lucide-sparkles" class="text-amber-300" />
          <span>ร่วมเป็นส่วนหนึ่งของการเปลี่ยนแปลง</span>
        </div>

        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
          เป็น<span class="text-indigo-200">อาสาสมัคร</span><br>
          สร้าง<span class="text-violet-200">การเปลี่ยนแปลง</span>
        </h1>

        <p class="text-lg sm:text-xl text-indigo-100/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          ค้นหากิจกรรมจิตอาสาที่ใช่สำหรับคุณ ร่วมมือกับองค์กรที่หลากหลาย และสร้างผลกระทบเชิงบวกให้กับชุมชนของเรา
        </p>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <UButton
            to="/events"
            label="ดูกิจกรรมทั้งหมด"
            icon="i-lucide-search"
            size="xl"
            class="bg-white text-indigo-700 hover:bg-indigo-50 shadow-xl shadow-black/10 font-semibold"
            :ui="{ base: 'bg-white text-indigo-700 hover:bg-indigo-50' }"
          />
          <UButton
            label="สมัครเป็นอาสาสมัคร"
            icon="i-lucide-user-plus"
            size="xl"
            variant="outline"
            class="border-white/30 text-white hover:bg-white/10 font-semibold"
          />
        </div>
      </div>
    </div>

    <!-- Decorative dots -->
    <div class="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white dark:from-gray-950 to-transparent z-10" />
  </section>
</template>

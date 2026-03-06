<script setup lang="ts">
import type { Category } from '~/composables/useMockData'

defineProps<{
  categories: Category[]
}>()
</script>

<template>
  <section class="py-16 sm:py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
          หมวดหมู่กิจกรรม
        </h2>
        <p class="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
          เลือกหมวดหมู่ที่คุณสนใจ แล้วค้นหากิจกรรมที่ตรงใจ
        </p>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 stagger-children">
        <NuxtLink
          v-for="cat in categories"
          :key="cat.id"
          :to="`/events?category=${cat.id}`"
          class="category-card glass-card rounded-2xl p-5 text-center fade-in-up group"
        >
          <div
            class="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center transition-transform group-hover:scale-110"
            :style="{ backgroundColor: cat.color + '15' }"
          >
            <UIcon
              :name="cat.icon"
              class="text-2xl"
              :style="{ color: cat.color }"
            />
          </div>
          <h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-1">
            {{ cat.name }}
          </h3>
          <p class="text-xs text-gray-500 dark:text-gray-400">
            {{ cat.count }} กิจกรรม
          </p>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

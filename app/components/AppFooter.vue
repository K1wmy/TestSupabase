<template>
  <footer class="border-t border-gray-200/50 dark:border-gray-800/50 bg-gray-50 dark:bg-gray-950/50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Brand -->
        <div>
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <UIcon name="i-lucide-heart-handshake" class="text-white text-sm" />
            </div>
            <span class="text-base font-bold bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">
              VolunteerHub
            </span>
          </div>
          <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            แพลตฟอร์มเชื่อมต่ออาสาสมัครกับกิจกรรมเพื่อสังคม สร้างการเปลี่ยนแปลงที่ดีให้กับชุมชน
          </p>
        </div>

        <!-- Links -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-4">ลิงค์</h4>
          <ul class="space-y-2">
            <li>
              <NuxtLink to="/" class="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">หน้าแรก</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/events" class="text-sm text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">กิจกรรม</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white mb-4">ติดต่อ</h4>
          <ul class="space-y-2">
            <li class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-lucide-mail" class="text-base" />
              contact@volunteerhub.th
            </li>
            <li class="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <UIcon name="i-lucide-phone" class="text-base" />
              02-123-4567
            </li>
          </ul>
        </div>
      </div>

      <USeparator class="my-8" />

      <div class="flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-xs text-gray-400 dark:text-gray-500">
          © {{ new Date().getFullYear() }} VolunteerHub — สร้างด้วย ❤️ เพื่อสังคม
        </p>
        <div class="flex items-center gap-3">
          <UButton icon="i-simple-icons-github" color="neutral" variant="ghost" size="xs" aria-label="GitHub" />
        </div>
      </div>
    </div>
  </footer>
</template>

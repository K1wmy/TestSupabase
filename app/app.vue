<script setup>
useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap' }
  ],
  htmlAttrs: {
    lang: 'th'
  }
})

const title = 'VolunteerHub — แพลตฟอร์มอาสาสมัครเพื่อสังคม'
const description = 'ค้นหากิจกรรมจิตอาสา สมัครเป็นอาสาสมัคร และสร้างการเปลี่ยนแปลงที่ดีให้กับสังคมไทย'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-white">
    <AppNavbar />

    <main>
      <NuxtPage />
    </main>

    <AppFooter />
  </div>
</template>

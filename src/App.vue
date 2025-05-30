<script setup lang="ts">
import { ref, watch } from 'vue'
import { darkTheme } from 'naive-ui'
import themeOverrides from '@/theme-overrides'

const isDark = ref(false)

watch(isDark, (val) => {
  document.documentElement.classList.toggle('tw-dark', val)
})
</script>

<template>
  <n-config-provider
      :theme="isDark ? darkTheme : null"
      :theme-overrides="themeOverrides"
  >
    <n-global-style />
    <router-view
        :dark="isDark"
        @update:dark="(v) => (isDark = v)"
    />
  </n-config-provider>
</template>

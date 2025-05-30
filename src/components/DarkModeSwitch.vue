<script setup lang="ts">
const props = defineProps<{ dark: boolean }>()
const emit = defineEmits<{
  (e: 'update:dark', value: boolean): void
}>()
</script>

<template>
  <!-- Tailwind: Prefix + Dark-Variante -->
  <n-h1 class="text-blue-600 dark:text-sky-400">
    Hello
  </n-h1>

  <n-space align="center" justify="center">
    <span>🌞</span>

    <!-- Zwei-Wege-Binding: -->
    <!-- `v-model:value` statt `:value` ➜ Switch steuert das Ref     -->
    <n-switch
        v-model:value="props.dark"
        @update:value="emit('update:dark', $event)"
    />                                                                              <!-- ✔ -->
    <span>🌙</span>
  </n-space>
</template>

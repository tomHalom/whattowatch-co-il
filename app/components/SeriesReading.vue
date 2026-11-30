<script setup lang="ts">
const props = defineProps<{ text?: string }>()

const paragraphs = computed(() =>
  (props.text || '')
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean),
)
</script>

<template>
  <section v-if="paragraphs.length" class="series-reading">
    <h2 class="font-display text-lg font-bold text-milk-parchment">למה להתחיל דווקא כאן</h2>
    <p v-for="(paragraph, index) in paragraphs" :key="index">{{ paragraph }}</p>
  </section>
</template>

<style scoped>
.series-reading {
  margin-top: 1.25rem;
}
.series-reading p {
  margin: 0.75rem 0 0;
  font-size: 1rem;
  line-height: 1.75;
  color: rgba(242, 238, 228, 0.92);
}
</style>

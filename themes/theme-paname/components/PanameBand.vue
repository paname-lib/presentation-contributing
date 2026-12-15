<script setup lang="ts">
// Liseré aux couleurs de la charte PANAME, dans l'ordre de la charte :
// figue, mousse, curry, carbone.
// « full » (couverture et page de fin) : le segment carbone s'étire jusqu'au bord droit.
const props = withDefaults(defineProps<{
  full?: boolean
  top?: number
}>(), {
  full: false,
  top: 0,
})
</script>

<template>
  <div class="paname-band" :class="{ 'paname-band-full': props.full }" :style="{ top: `${props.top}px` }">
    <template v-if="props.full">
      <span style="width: 260px; background: var(--paname-figue)" />
      <span style="width: 200px; background: var(--paname-mousse)" />
      <span style="width: 200px; background: var(--paname-curry)" />
      <span class="paname-band-stretch" style="background: var(--paname-carbone)" />
    </template>
    <template v-else>
      <span style="width: 220px; background: var(--paname-figue)" />
      <span style="width: 180px; background: var(--paname-mousse)" />
      <span style="width: 180px; background: var(--paname-curry)" />
      <span style="width: 200px; background: var(--paname-carbone)" />
    </template>
  </div>
</template>

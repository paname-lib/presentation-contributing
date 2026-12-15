<!--
  Intertitre PANAME : grand numéro coloré (couleur figue par défaut).

  ---
  layout: section
  number: 3        # facultatif (numérotation automatique), false pour masquer
  color: mousse    # facultatif : autre couleur de la charte (figue, mousse, curry, carbone) ou couleur CSS
  ---
  # Titre de la partie
  Sous-titre facultatif
-->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

const { $slidev, $page, $frontmatter } = useSlideContext()

// rang de cet intertitre parmi les diapositives « section » qui précèdent
const index = computed(() => $slidev.nav.slides
  .filter(route => route.no <= $page.value && route.meta?.slide?.frontmatter?.layout === 'section')
  .length)

const number = computed(() => {
  const n = $frontmatter.number
  if (n === false)
    return null
  return String(n ?? index.value).padStart(2, '0')
})

const charte = ['figue', 'mousse', 'curry', 'carbone']

const color = computed(() => {
  const c = $frontmatter.color ?? 'figue'
  return charte.includes(c) ? `var(--paname-${c})` : c
})
</script>

<template>
  <div class="slidev-layout paname paname-section">
    <PanameBand />
    <div class="paname-section-body">
      <div v-if="number" class="paname-section-number" :style="{ color }">
        {{ number }}
      </div>
      <slot />
    </div>
    <PanameFooter />
  </div>
</template>

<!--
  Couverture PANAME : logo baseline en haut à gauche, liseré pleine largeur,
  titre à gauche, rangée des quatre institutions en bas.
  Fond blanc par défaut ; `cover: carbone` pour un fond sombre
  (dans themeConfig pour toute la présentation, ou dans le frontmatter de la diapositive).

  ---
  layout: cover
  ---
  # Titre de la présentation
  Sous-titre
-->
<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
import logoRvb from '../assets/paname-baseline-rvb.svg'
import logoBlanc from '../assets/paname-baseline-blanc.svg'
import { useCoverStyle } from '../composables/useCoverStyle'

const { $slidev, $frontmatter } = useSlideContext()
const footer = computed(() => $frontmatter.footer ?? $slidev.themeConfigs.footer)
const cover = useCoverStyle()
const dark = computed(() => cover.value === 'carbone')
</script>

<template>
  <div class="slidev-layout paname paname-cover" :class="{ 'paname-dark': dark }">
    <div v-if="dark" class="paname-cover-fill" />
    <PanameBand full />
    <img class="paname-cover-logo" :src="dark ? logoBlanc : logoRvb" alt="PANAME – Privacy Auditing of AI Models">
    <div class="paname-cover-body">
      <slot />
    </div>
    <div v-if="footer" class="paname-cover-footer">{{ footer }}</div>
    <PanameInstitutions :dark="dark" />
  </div>
</template>

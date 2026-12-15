<!--
  Page de fin PANAME : même habillage que la couverture (fond blanc par défaut,
  `cover: carbone` pour un fond sombre), rangée des quatre institutions en bas.

  ---
  layout: end
  ---
  # Merci de votre attention
  Contact – lien informations
-->
<script setup lang="ts">
import { computed } from 'vue'
import logoRvb from '../assets/paname-baseline-rvb.svg'
import logoBlanc from '../assets/paname-baseline-blanc.svg'
import { useCoverStyle } from '../composables/useCoverStyle'

const cover = useCoverStyle()
const dark = computed(() => cover.value === 'carbone')
</script>

<template>
  <div class="slidev-layout paname paname-cover paname-end" :class="{ 'paname-dark': dark }">
    <div v-if="dark" class="paname-cover-fill" />
    <PanameBand full />
    <img class="paname-cover-logo" :src="dark ? logoBlanc : logoRvb" alt="PANAME – Privacy Auditing of AI Models">
    <div class="paname-cover-body">
      <slot>
        <h1>Merci de votre attention</h1>
      </slot>
    </div>
    <PanameInstitutions :dark="dark" />
  </div>
</template>

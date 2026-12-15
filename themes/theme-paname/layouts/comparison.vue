<!--
  Comparaison : cartes 2 × 2 (ou 2 × 1 avec seulement ::a:: et ::b::)

  ---
  layout: comparison
  ---
  # Titre
  ::a::
  ## En-tête (carré figue)
  - contenu
  ::b::
  ## En-tête (carré mousse)
  ::c::
  ## En-tête (carré curry)
  ::d::
  ## En-tête (carré carbone)
-->
<script setup lang="ts">
const cells = ['a', 'b', 'c', 'd'] as const
</script>

<template>
  <div class="slidev-layout paname paname-comparison">
    <PanameBand />
    <div class="paname-frame">
      <div class="paname-header">
        <slot />
      </div>
      <div class="paname-grid">
        <template v-for="cell in cells" :key="cell">
          <div v-if="$slots[cell]" class="paname-card paname-text" :class="`paname-card-${cell}`">
            <slot :name="cell" />
          </div>
        </template>
      </div>
    </div>
    <PanameFooter />
  </div>
</template>

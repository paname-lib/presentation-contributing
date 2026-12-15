<!--
  Message clé : encadré figue très clair sous le titre

  ---
  layout: highlight
  ---
  # Titre
  - Message clé
    - Détail
-->
<template>
  <div class="slidev-layout paname paname-highlight">
    <PanameBand />
    <div class="paname-frame paname-hl paname-text">
      <slot />
    </div>
    <PanameFooter />
  </div>
</template>

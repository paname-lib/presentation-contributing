<!--
  Titre et contenu (layout par défaut)

  # Titre
  - Niveau 1 : carré figue
    - Niveau 2 : tiret gris
-->
<template>
  <div class="slidev-layout paname paname-default">
    <PanameBand />
    <div class="paname-frame paname-text">
      <slot />
    </div>
    <PanameFooter />
  </div>
</template>

<!--
  Titre seul : titre puis zone libre (schéma, image, tableau…).
  Ajouter class="paname-text" à un bloc pour retrouver les styles de texte du thème.

  ---
  layout: title-only
  ---
  # Titre
-->
<template>
  <div class="slidev-layout paname paname-title-only">
    <PanameBand />
    <div class="paname-frame">
      <slot />
    </div>
    <PanameFooter />
  </div>
</template>

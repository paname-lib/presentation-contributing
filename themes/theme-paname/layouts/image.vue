<!--
  Image seule : une image centrée, contrainte à la zone de contenu sans changer
  son ratio (object-fit: contain). Le liseré et le pied de page PANAME restent.

  ---
  layout: image
  ---
  ![](./images/submit-review.png)
-->
<template>
  <div class="slidev-layout paname paname-image">
    <PanameBand />
    <div class="paname-frame paname-image-frame">
      <slot />
    </div>
    <PanameFooter />
  </div>
</template>

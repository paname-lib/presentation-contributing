<!--
  Vide : canevas libre, avec le pied de page (logo PANAME, texte, numéro).

  ---
  layout: blank
  ---
-->
<template>
  <div class="slidev-layout paname paname-blank">
    <div class="paname-free">
      <slot />
    </div>
    <PanameFooter />
  </div>
</template>

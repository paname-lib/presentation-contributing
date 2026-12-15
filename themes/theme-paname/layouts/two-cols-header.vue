<!--
  Deux contenus

  ---
  layout: two-cols-header
  ---
  # Titre
  ::left::
  - Colonne gauche
  ::right::
  - Colonne droite
-->
<template>
  <div class="slidev-layout paname paname-two-cols">
    <PanameBand />
    <div class="paname-frame">
      <div class="paname-header">
        <slot />
      </div>
      <div class="paname-cols">
        <div class="paname-text">
          <slot name="left" />
        </div>
        <div class="paname-text">
          <slot name="right" />
        </div>
      </div>
      <div class="paname-bottom">
        <slot name="bottom" />
      </div>
    </div>
    <PanameFooter />
  </div>
</template>

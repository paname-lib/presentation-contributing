<script setup lang="ts">
// Rangée des quatre institutions du projet PANAME, dans l'ordre de la charte :
// CNIL, ANSSI, PEReN, Inria (projet IPoP du PEPR Cybersécurité piloté par Inria).
// Sur fond sombre (`dark`), chaque logo est posé sur un chip blanc (contraste charte).
import logoCnil from '../assets/logo-cnil.png'
import logoAnssi from '../assets/logo-anssi.png'
import logoPeren from '../assets/logo-peren.png'
import logoInria from '../assets/logo-inria.png'

const props = withDefaults(defineProps<{ dark?: boolean }>(), { dark: false })

const logos = []
//[
//  { src: logoCnil, name: 'CNIL', h: 32 },
//  { src: logoAnssi, name: 'ANSSI', h: 42 },
//  { src: logoPeren, name: 'PEReN', h: 32 },
//  { src: logoInria, name: 'Inria', h: 28 },
//]
</script>

<template>
  <div class="paname-institutions" :class="{ 'paname-institutions-dark': props.dark }">
    <img
      v-for="l in logos"
      :key="l.name"
      :src="l.src"
      :alt="l.name"
      :style="{ height: `${l.h}px` }"
    />
  </div>
</template>

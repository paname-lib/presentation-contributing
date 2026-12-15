<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'
// Fond blanc des pages de contenu → logo principal (variantes rvb, pixels colorés)
import logo from '../assets/paname-wordmark-rvb.svg'

// info: false n'affiche que le logo (page « Vide »)
const props = withDefaults(defineProps<{ info?: boolean }>(), { info: true })

const { $slidev, $page, $frontmatter } = useSlideContext()

const footer = computed(() => $frontmatter.footer ?? $slidev.themeConfigs.footer)
const showNumber = computed(() => ($frontmatter.slideNumber ?? $slidev.themeConfigs.slideNumber ?? true) !== false)
</script>

<template>
  <img class="paname-footer-logo" :src="logo" alt="PANAME – Privacy Auditing of AI Models">
  <div v-if="props.info && (footer || showNumber)" class="paname-footer-info">
    <span v-if="footer">{{ footer }}</span>
    <span v-if="showNumber" class="paname-footer-number">{{ $page }}</span>
  </div>
</template>

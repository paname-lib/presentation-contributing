import { useSlideContext } from '@slidev/client'
import { computed } from 'vue'

// Style de la couverture et de la page de fin : `cover: white` (défaut) ou
// `cover: carbone` (dans themeConfig pour toute la présentation, ou dans le
// frontmatter de la diapositive).
export function useCoverStyle() {
  const { $slidev, $frontmatter } = useSlideContext()
  const value = computed(() => $frontmatter.cover ?? $slidev.themeConfigs.cover ?? 'white')
  return computed(() => (value.value === 'carbone' ? 'carbone' : 'white'))
}

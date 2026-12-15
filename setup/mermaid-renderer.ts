import type { MermaidConfig } from 'mermaid'
import { clearUndefined } from '@antfu/utils'
import mermaid from 'mermaid/dist/mermaid.esm.mjs'

// Slidev injects rendered mermaid into a Shadow DOM, so global CSS selectors like
// `.mermaid svg { max-width: 100% }` can NEVER target the SVG inside it. The only
// styling that applies is authored inline on the SVG element itself. This renderer
// injects inline `max-width` / `max-height` constraints (while keeping `viewBox`
// for a preserved aspect ratio) so the diagram fits its frame without distortion.
mermaid.startOnLoad = false
mermaid.initialize({ startOnLoad: false })

let containerElement: Element | undefined

async function fitSvg(svg: string): Promise<string> {
  // Make the SVG fill its container box and use its viewBox + preserveAspectRatio
  // to scale the drawing down to fit ("meet" letterboxes, never crops, and keeps
  // the aspect ratio). A plain max-height % may not resolve because the container
  // height is a flex-derived size; filling the box sidesteps that entirely.
  //
  // IMPORTANT: mermaid emits its own `style`, `width` and `height` on the <svg>.
  // If we simply append a v style attribute, the HTML parser keeps the FIRST `style`
  // (mermaid's) and drops ours, so our sizing is ignored. We must first strip any
  // existing style/width/height attrs from the opening tag, then inject our own.
  return svg.replace(
    /<svg([^>]*)>/,
    (all, attrs: string) => {
      let a = attrs
      // Strip mermaid's style/width/height attributes (single or double quotes).
      a = a.replace(/\sstyle\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
      a = a.replace(/\swidth\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
      a = a.replace(/\sheight\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
      // Add preserveAspectRatio="meet" if not present so the drawing is contained.
      if (!/\bpreserveAspectRatio\s*=/.test(a))
        a += ' preserveAspectRatio="xMidYMid meet"'
      // Fill the bounded host block box (see .mermaid CSS) and let the viewBox +
      // preserveAspectRatio="meet" letterbox/center the drawing inside it.
      return `<svg${a} style="width:100%; height:100%; max-width:100%; max-height:100%; display:block;">`
    },
  )
}

// Slidev's renderMermaid() calls `await setup()` and then `await renderer(code,
// options)`. So the default export must resolve to the actual renderer function —
// NOT to another function that has to be called again. Return `(code, options) =>
// Promise<string>` directly.
export default () => async (code: string, options: Record<string, any> = {}) => {
  containerElement ??= document.getElementById('mermaid-rendering-container')!
  const config: MermaidConfig = {
    startOnLoad: false,
    ...clearUndefined({ ...options }),
  }
  config.theme ??= 'default'
  mermaid.initialize(config)

  const id = `mermaid-${Math.random().toString(36).slice(2, 8)}`
  const { svg } = await mermaid.render(id, code, containerElement)
  return await fitSvg(svg)
}

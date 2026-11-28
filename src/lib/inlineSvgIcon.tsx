import { useId, useMemo } from 'react'
import type { CSSProperties } from 'react'

export interface CustomIconProps {
  size?: number | string
  color?: string
  style?: CSSProperties
  className?: string
  title?: string
}

interface InlineSvgIconProps extends CustomIconProps {
  source: string
}

/**
 * Renders a bundled SVG inline so CSS can size/colour it.
 *
 * The SVG files reuse generic gradient / clip-path ids and class names, so
 * every instance gets a React-generated prefix before it is injected. Without
 * that, rendering two icons on the same page would make them share whichever
 * <defs> (or <style>) happened to be first in the document.
 */
export function InlineSvgIcon({ source, size = 24, style, className, title }: InlineSvgIconProps) {
  const rawId = useId()
  const prefix = rawId.replace(/[^a-zA-Z0-9_-]/g, '')

  const markup = useMemo(() => {
    // Some downloaded SVGs (e.g. the Wikimedia SharePoint file) start with an
    // XML declaration, which is not valid inside inline HTML.
    let svg = source
      .replace(/^\s*<\?xml[^>]*\?>\s*/i, '')
      .replace(/^\s*<!DOCTYPE[^>]*>\s*/i, '')
    const ids = new Set<string>()
    for (const match of svg.matchAll(/\bid="([^"]+)"/g)) ids.add(match[1])

    for (const id of ids) {
      svg = svg.split(`id="${id}"`).join(`id="${prefix}-${id}"`)
      svg = svg.split(`url(#${id})`).join(`url(#${prefix}-${id})`)
      svg = svg.split(`href="#${id}"`).join(`href="#${prefix}-${id}"`)
    }

    // Classes declared in an injected <style> block are global, so scope them
    // as well (some vendor SVGs use .f/.g/.h etc. instead of fill attributes).
    const classes = new Set<string>()
    for (const block of svg.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
      for (const match of block[1].matchAll(/\.([a-zA-Z_][\w-]*)/g)) classes.add(match[1])
    }
    for (const attr of svg.matchAll(/class="([^"]+)"/g)) {
      for (const cls of attr[1].split(/\s+/)) if (cls) classes.add(cls)
    }
    for (const cls of classes) {
      svg = svg.split(`.${cls}`).join(`.${prefix}-${cls}`)
      svg = svg.split(`class="${cls}"`).join(`class="${prefix}-${cls}"`)
    }

    // Let the component own the rendered size while keeping the source viewBox.
    svg = svg.replace(/<svg\b([^>]*)>/, (_match, attrs: string) => {
      const cleaned = attrs.replace(/\s(?:width|height)="[^"]*"/g, '')
      return `<svg${cleaned} width="${size}" height="${size}" role="img" aria-hidden="true" focusable="false">`
    })

    return svg
  }, [source, size, prefix])

  return (
    <span
      className={className}
      title={title}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        lineHeight: 0,
        width: size,
        height: size,
        ...style,
      }}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  )
}

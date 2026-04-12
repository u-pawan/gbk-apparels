import { useContent } from '../contexts/ContentContext'

/**
 * Renders plain text normally.
 * In edit mode: turns into a contentEditable span with a dashed outline.
 *
 * Props:
 *   contentKey  – Firestore key (e.g. "home.heroLine1")
 *   fallback    – text to show if nothing saved yet
 *   tag         – HTML tag to render ("span", "h1", "p", …)
 *   multiline   – allow Enter key (default false)
 *   className   – forwarded to the element
 */
export default function EditableText({
  contentKey,
  fallback = '',
  tag: Tag = 'span',
  multiline = false,
  className = '',
  style,
}) {
  const { get, set, editMode } = useContent()
  const value = get(contentKey, fallback)

  if (!editMode) {
    return (
      <Tag className={className} style={style}>
        {value}
      </Tag>
    )
  }

  return (
    <Tag
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      className={[
        className,
        'outline-2 outline-dashed outline-primary/50 outline-offset-2',
        'rounded cursor-text focus:outline-primary focus:bg-primary-fixed/10',
        'transition-all min-w-[1em]',
      ].join(' ')}
      style={style}
      onBlur={(e) => set(contentKey, e.currentTarget.innerText.trim())}
      onKeyDown={(e) => {
        if (!multiline && e.key === 'Enter') {
          e.preventDefault()
          e.currentTarget.blur()
        }
      }}
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: value || fallback }}
    />
  )
}

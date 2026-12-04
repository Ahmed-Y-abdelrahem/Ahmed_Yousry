'use client'

import { useEffect, useRef, useState } from 'react'

export function PortfolioInteractions() {
  const dialog = useRef(null)
  const opener = useRef(null)
  const [source, setSource] = useState(null)

  useEffect(() => {
    function openImage(event) {
      const link = event.target.closest('a[data-lightbox]')
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      opener.current = link
      setSource({ url: link.href, label: link.dataset.alt })
      dialog.current.showModal()
    }

    document.addEventListener('click', openImage)
    return () => document.removeEventListener('click', openImage)
  }, [])

  return (
    <dialog
      ref={dialog}
      aria-labelledby="lightbox-title"
      onClose={() => {
        setSource(null)
        opener.current?.focus()
      }}
      onClick={event => {
        if (event.target !== event.currentTarget) return
        const rect = event.currentTarget.getBoundingClientRect()
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
          event.currentTarget.close()
        }
      }}
    >
      <header>
        <h2 id="lightbox-title">{source?.label || 'Source image'}</h2>
        <form method="dialog"><button aria-label="Close image" autoFocus>Close</button></form>
      </header>
      {source && <>
        <img src={source.url} alt={source.label} />
        <a href={source.url} target="_blank" rel="noopener">Open original in a new tab</a>
      </>}
    </dialog>
  )
}


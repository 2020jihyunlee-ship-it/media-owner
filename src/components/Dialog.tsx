import { useEffect, useId, useRef, type ReactNode, type MouseEvent } from 'react'
import { Icon } from './Icon'
let openDialogs = 0
let previousOverflow = ''
export function Dialog({ title, onClose, children, wide = false }:
  { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)
  const headingId = useId()
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const dialog = ref.current
    dialog?.showModal()
    if (openDialogs === 0) previousOverflow = document.body.style.overflow
    openDialogs += 1
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      openDialogs -= 1
      if (openDialogs === 0) document.body.style.overflow = previousOverflow
      if (previous?.isConnected && !previous.closest('dialog:not([open])')) previous.focus({ preventScroll: true })
    }
  }, [])
  const backdrop = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target !== ref.current) return
    const rect = ref.current.getBoundingClientRect()
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) onClose()
  }
  return <dialog ref={ref} className={`dialog ${wide ? 'dialog-wide' : ''}`} onClick={backdrop}
    onCancel={event => { event.preventDefault(); onClose() }} aria-labelledby={headingId}>
    <div className="dialog-heading"><h2 id={headingId}>{title}</h2>
      <button className="icon-button" onClick={onClose} aria-label="닫기"><Icon name="close"/></button></div>
    {children}
  </dialog>
}

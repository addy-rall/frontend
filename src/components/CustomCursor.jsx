import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const bubblesRef = useRef([])
  const posRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef(null)
  const lastBubbleRef = useRef(0)

  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    // Hide default cursor globally
    document.body.style.cursor = 'none'

    const handleMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY }
      cursor.style.transform = `translate(${e.clientX - 12}px, ${e.clientY - 12}px)`

      const now = Date.now()
      if (now - lastBubbleRef.current > 35) {
        lastBubbleRef.current = now
        spawnBubble(e.clientX, e.clientY)
      }
    }

    const handleDown = () => cursor.classList.add('pressed')
    const handleUp   = () => cursor.classList.remove('pressed')

    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup',   handleUp)

    return () => {
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup',   handleUp)
    }
  }, [])

  function spawnBubble(x, y) {
    const bubble = document.createElement('div')
    const size   = 6 + Math.random() * 14
    const hue    = 160 + Math.random() * 60   // teal-to-blue range
    const dx     = (Math.random() - 0.5) * 60
    const dy     = -(20 + Math.random() * 50)
    const dur    = 700 + Math.random() * 600

    bubble.style.cssText = `
      position: fixed;
      left: ${x - size / 2}px;
      top:  ${y - size / 2}px;
      width:  ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: hsla(${hue}, 55%, 60%, 0.55);
      border: 1px solid hsla(${hue}, 70%, 80%, 0.4);
      pointer-events: none;
      z-index: 99998;
      transition: transform ${dur}ms cubic-bezier(0.25,0.46,0.45,0.94),
                  opacity   ${dur}ms ease;
    `
    document.body.appendChild(bubble)

    // Trigger animation on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const spin = (Math.random() - 0.5) * 360
        bubble.style.transform = `translate(${dx}px, ${dy}px) rotate(${spin}deg) scale(0.2)`
        bubble.style.opacity   = '0'
      })
    })

    setTimeout(() => bubble.remove(), dur + 50)
  }

  return (
    <>
      <style>{`
        #pf-cursor {
          position: fixed;
          top: 0; left: 0;
          width: 24px; height: 24px;
          border-radius: 50%;
          border: 2px solid rgba(45, 107, 107, 0.8);
          background: rgba(45, 107, 107, 0.12);
          pointer-events: none;
          z-index: 99999;
          will-change: transform;
          transition: width 0.15s ease, height 0.15s ease,
                      background 0.15s ease, border-color 0.15s ease;
          backdrop-filter: blur(1px);
        }
        #pf-cursor::after {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 4px; height: 4px;
          border-radius: 50%;
          background: rgba(45, 107, 107, 0.9);
          transition: width 0.15s ease, height 0.15s ease;
        }
        #pf-cursor.pressed {
          width: 18px; height: 18px;
          background: rgba(45, 107, 107, 0.25);
          border-color: rgba(45, 107, 107, 1);
        }
        #pf-cursor.pressed::after {
          width: 6px; height: 6px;
        }
        * { cursor: none !important; }
      `}</style>
      <div id="pf-cursor" ref={cursorRef} />
    </>
  )
}

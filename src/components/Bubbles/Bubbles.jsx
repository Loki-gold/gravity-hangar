import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { CLASSES, NATIONS, TANKS } from '../../data/tanks.js'
import { useBubbleMode } from './bubbleMode.js'
import './Bubbles.scss'

// Сколько сфер держим в DOM. Остальные танки остаются в каталоге.
const POOL_SIZE = 18

function pickBubbles() {
  const featured = TANKS.filter((tank) => tank.featured)
  const rest = TANKS.filter((tank) => !tank.featured)
  return [...featured, ...rest].slice(0, POOL_SIZE)
}

function bubbleLimit(width) {
  if (width < 640) return 6
  if (width < 1024) return 9
  return 12
}

function bubbleSize(index, width) {
  const base = width < 640 ? 44 : width < 1024 ? 54 : 62
  const spread = width < 640 ? 18 : width < 1024 ? 28 : 38
  return Math.round(base + (((index * 37) % 100) / 100) * spread)
}

function rand(min, max) {
  return min + Math.random() * (max - min)
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function paint(bubble) {
  bubble.el.style.transform = `translate3d(${bubble.x - bubble.r}px, ${bubble.y - bubble.r}px, 0)`
}

// На старте держим сферы ближе к краям, чтобы не закрывать заголовки в центре.
function spawnSpot(r, width, height) {
  const edge = width * 0.26
  const padding = 10

  if (edge > r * 2 + padding * 2 && Math.random() < 0.72) {
    const left = Math.random() < 0.5
    const x = left
      ? rand(r + padding, Math.max(r + padding + 1, edge - r))
      : rand(Math.min(width - edge + r, width - r - padding - 1), width - r - padding)

    return { x, y: rand(r + padding, Math.max(r + padding + 1, height - r - padding)) }
  }

  return {
    x: rand(r + padding, Math.max(r + padding + 1, width - r - padding)),
    y: rand(r + padding, Math.max(r + padding + 1, height - r - padding)),
  }
}

/**
 * Bubbles — слой с плавающими сферами танков.
 * Физика считается вручную в requestAnimationFrame, React отвечает только за разметку.
 */
export default function Bubbles() {
  const navigate = useNavigate()
  const mode = useBubbleMode()
  const items = useMemo(pickBubbles, [])
  const [baseWidth] = useState(() => window.innerWidth)
  const [limit, setLimit] = useState(() => bubbleLimit(window.innerWidth))

  const fieldRef = useRef(null)
  const nodesRef = useRef([])
  const statesRef = useRef([])
  const frameRef = useRef(0)
  const limitRef = useRef(limit)
  const modeRef = useRef(mode)
  const reducedRef = useRef(false)
  const sizeRef = useRef({ width: window.innerWidth, height: window.innerHeight })
  const pointerRef = useRef({ x: 0, y: 0, active: false })
  const dragRef = useRef(null)
  const lastTimeRef = useRef(0)
  const elapsedRef = useRef(0)
  const timersRef = useRef([])
  const controlsRef = useRef({ start() {}, stop() {} })

  limitRef.current = limit
  modeRef.current = mode

  // Следим за размером окна: обновляем границы и количество видимых сфер.
  useEffect(() => {
    const onResize = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      sizeRef.current = { width, height }
      setLimit(bubbleLimit(width))

      statesRef.current.forEach((bubble) => {
        if (!bubble) return
        bubble.x = clamp(bubble.x, bubble.r + 4, Math.max(bubble.r + 5, width - bubble.r - 4))
        bubble.y = clamp(bubble.y, bubble.r + 4, Math.max(bubble.r + 5, height - bubble.r - 4))
        paint(bubble)
      })
    }

    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Инициализация физики и запуск/остановка анимации при смене режима.
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncReduced = () => {
      reducedRef.current = media.matches
    }
    syncReduced()
    media.addEventListener('change', syncReduced)

    const width = window.innerWidth
    const height = window.innerHeight
    sizeRef.current = { width, height }

    const states = items.map((tank, index) => {
      const el = nodesRef.current[index]
      if (!el) return null

      const r = (Number.parseFloat(el.style.getPropertyValue('--size')) || 90) / 2
      const spot = spawnSpot(r, width, height)
      const bubble = {
        index,
        tank,
        el,
        r,
        x: spot.x,
        y: spot.y,
        vx: rand(-18, 18),
        vy: rand(-18, 18),
        phase: rand(0, Math.PI * 2),
        wobble: rand(0.35, 0.9),
        dragging: false,
        moved: false,
        pointerId: null,
        offsetX: 0,
        offsetY: 0,
        startX: 0,
        startY: 0,
        lastX: 0,
        lastY: 0,
        lastT: 0,
      }

      paint(bubble)
      return bubble
    })

    statesRef.current = states

    const step = (now) => {
      const dt = Math.min(0.033, (now - lastTimeRef.current) / 1000)
      lastTimeRef.current = now
      elapsedRef.current += dt

      const { width: viewWidth, height: viewHeight } = sizeRef.current
      const activeLimit = limitRef.current
      const bubbles = statesRef.current

      for (let i = 0; i < activeLimit; i += 1) {
        const bubble = bubbles[i]
        if (!bubble || bubble.dragging) continue

        bubble.vx += Math.cos(elapsedRef.current * bubble.wobble + bubble.phase) * 6 * dt
        bubble.vy += Math.sin(elapsedRef.current * bubble.wobble * 0.85 + bubble.phase) * 6 * dt

        const pointer = pointerRef.current
        if (pointer.active) {
          const dx = bubble.x - pointer.x
          const dy = bubble.y - pointer.y
          const distance = Math.hypot(dx, dy) || 1
          const radius = bubble.r + 150

          if (distance < radius) {
            const force = (1 - distance / radius) * 720
            bubble.vx += (dx / distance) * force * dt
            bubble.vy += (dy / distance) * force * dt
          }
        }

        const speed = Math.hypot(bubble.vx, bubble.vy)
        if (speed > 300) {
          bubble.vx = (bubble.vx / speed) * 300
          bubble.vy = (bubble.vy / speed) * 300
        }

        bubble.vx *= 0.995
        bubble.vy *= 0.995
        bubble.x += bubble.vx * dt
        bubble.y += bubble.vy * dt

        if (bubble.x - bubble.r < 0) {
          bubble.x = bubble.r
          bubble.vx = Math.abs(bubble.vx) * 0.82
        } else if (bubble.x + bubble.r > viewWidth) {
          bubble.x = viewWidth - bubble.r
          bubble.vx = -Math.abs(bubble.vx) * 0.82
        }

        if (bubble.y - bubble.r < 0) {
          bubble.y = bubble.r
          bubble.vy = Math.abs(bubble.vy) * 0.82
        } else if (bubble.y + bubble.r > viewHeight) {
          bubble.y = viewHeight - bubble.r
          bubble.vy = -Math.abs(bubble.vy) * 0.82
        }
      }

      // Мягкие столкновения, чтобы сферы не слипались в одну кучу.
      for (let a = 0; a < activeLimit; a += 1) {
        const first = bubbles[a]
        if (!first) continue

        for (let c = a + 1; c < activeLimit; c += 1) {
          const second = bubbles[c]
          if (!second) continue

          const dx = second.x - first.x
          const dy = second.y - first.y
          const distanceSq = dx * dx + dy * dy
          const minDistance = first.r + second.r

          if (distanceSq === 0 || distanceSq >= minDistance * minDistance) continue

          const distance = Math.sqrt(distanceSq)
          const nx = dx / distance
          const ny = dy / distance
          const push = (minDistance - distance) / 2

          first.x -= nx * push
          first.y -= ny * push
          second.x += nx * push
          second.y += ny * push

          const relative = (second.vx - first.vx) * nx + (second.vy - first.vy) * ny
          if (relative < 0) {
            const impulse = (-(1 + 0.85) * relative) / 2
            first.vx -= impulse * nx
            first.vy -= impulse * ny
            second.vx += impulse * nx
            second.vy += impulse * ny
          }
        }
      }

      for (let i = 0; i < activeLimit; i += 1) {
        if (bubbles[i]) paint(bubbles[i])
      }

      frameRef.current = requestAnimationFrame(step)
    }

    const start = () => {
      if (frameRef.current || reducedRef.current || modeRef.current === 'off') return
      lastTimeRef.current = performance.now()
      frameRef.current = requestAnimationFrame(step)
    }

    const stop = () => {
      if (!frameRef.current) return
      cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
    }

    controlsRef.current = { start, stop }

    if (modeRef.current !== 'off') start()

    return () => {
      stop()
      controlsRef.current = { start() {}, stop() {} }
      media.removeEventListener('change', syncReduced)
    }
  }, [items])

  // Отдельный эффект: переключение режима без пересоздания физики.
  useEffect(() => {
    document.documentElement.setAttribute('data-bubbles', mode)

    if (mode === 'off') {
      controlsRef.current.stop()
    } else {
      controlsRef.current.start()
    }
  }, [mode])

  // Курсор отталкивает сферы, поэтому слой ощущается живым.
  useEffect(() => {
    const onPointerMove = (event) => {
      pointerRef.current = { x: event.clientX, y: event.clientY, active: true }
    }
    const onPointerLeave = () => {
      pointerRef.current.active = false
    }
    const onBlur = () => {
      pointerRef.current.active = false
      const dragged = dragRef.current
      if (dragged) {
        dragged.el.classList.remove('is-dragging')
        dragRef.current = null
        dragged.dragging = false
      }
    }
    const onVisibility = () => {
      if (document.hidden) controlsRef.current.stop()
      else if (modeRef.current !== 'off') controlsRef.current.start()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('blur', onBlur)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('blur', onBlur)
      document.removeEventListener('visibilitychange', onVisibility)

      timersRef.current.forEach((timer) => window.clearTimeout(timer))
      timersRef.current = []
    }
  }, [])

  const launch = (bubble) => {
    bubble.el.classList.remove('is-hovered')
    bubble.el.classList.add('is-launching')

    const resetTimer = window.setTimeout(() => {
      bubble.el.classList.remove('is-launching')
    }, 650)

    const navigateTimer = window.setTimeout(() => {
      navigate(`/catalog?q=${encodeURIComponent(bubble.tank.name)}`)
    }, 180)

    timersRef.current.push(resetTimer, navigateTimer)
  }

  const handlePointerDown = (index, event) => {
    if (mode === 'off' || event.button > 0) return

    const bubble = statesRef.current[index]
    if (!bubble) return

    event.preventDefault()
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch (error) {
      // Некоторые браузеры не дают захват указателя — просто продолжаем.
    }

    dragRef.current = bubble
    bubble.dragging = true
    bubble.moved = false
    bubble.pointerId = event.pointerId
    bubble.offsetX = event.clientX - bubble.x
    bubble.offsetY = event.clientY - bubble.y
    bubble.startX = event.clientX
    bubble.startY = event.clientY
    bubble.lastX = event.clientX
    bubble.lastY = event.clientY
    bubble.lastT = performance.now()
    bubble.vx = 0
    bubble.vy = 0
    bubble.el.classList.add('is-dragging', 'is-hovered')
  }

  const handlePointerMove = (index, event) => {
    const bubble = dragRef.current
    if (!bubble || bubble.index !== index || event.pointerId !== bubble.pointerId) return

    event.preventDefault()

    const now = performance.now()
    const dt = Math.max(0.008, (now - bubble.lastT) / 1000)
    const { width, height } = sizeRef.current

    bubble.x = clamp(event.clientX - bubble.offsetX, bubble.r, width - bubble.r)
    bubble.y = clamp(event.clientY - bubble.offsetY, bubble.r, height - bubble.r)
    bubble.vx = ((event.clientX - bubble.lastX) / dt) * 0.7
    bubble.vy = ((event.clientY - bubble.lastY) / dt) * 0.7

    if (Math.hypot(event.clientX - bubble.startX, event.clientY - bubble.startY) > 8) {
      bubble.moved = true
    }

    bubble.lastX = event.clientX
    bubble.lastY = event.clientY
    bubble.lastT = now
    paint(bubble)
  }

  const handlePointerUp = (index, event) => {
    const bubble = dragRef.current
    if (!bubble || bubble.index !== index) return

    const wasClick = !bubble.moved
    bubble.vx = clamp(bubble.vx, -1200, 1200)
    bubble.vy = clamp(bubble.vy, -1200, 1200)
    bubble.dragging = false
    bubble.pointerId = null
    bubble.el.classList.remove('is-dragging')
    dragRef.current = null

    try {
      bubble.el.releasePointerCapture(event.pointerId)
    } catch (error) {
      // Захват мог быть уже снят браузером.
    }

    if (wasClick) launch(bubble)
  }

  const handlePointerCancel = (index) => {
    const bubble = dragRef.current
    if (!bubble || bubble.index !== index) return

    bubble.dragging = false
    bubble.pointerId = null
    bubble.el.classList.remove('is-dragging')
    dragRef.current = null
  }

  return (
    <div className="bubble-field" ref={fieldRef} data-bubble-field aria-hidden="true">
      {items.map((tank, index) => {
        const info = CLASSES[tank.className] ?? CLASSES.HEAVY
        const nation = NATIONS[tank.nation]?.short ?? tank.nation

        return (
          <a
            key={tank.slug}
            ref={(node) => {
              nodesRef.current[index] = node
            }}
            className="tank-bubble"
            href={`/catalog?q=${encodeURIComponent(tank.name)}`}
            style={{
              '--size': `${bubbleSize(index, baseWidth)}px`,
              '--bubble-color': info.color,
              display: index < limit ? undefined : 'none',
            }}
            tabIndex={-1}
            onPointerDown={(event) => handlePointerDown(index, event)}
            onPointerMove={(event) => handlePointerMove(index, event)}
            onPointerUp={(event) => handlePointerUp(index, event)}
            onPointerCancel={(event) => handlePointerCancel(index, event)}
            onPointerEnter={(event) => {
              if (mode !== 'off') event.currentTarget.classList.add('is-hovered')
            }}
            onPointerLeave={(event) => event.currentTarget.classList.remove('is-hovered')}
            onClick={(event) => event.preventDefault()}
            onDragStart={(event) => event.preventDefault()}
          >
            <span className="tank-bubble__halo" />
            <span className="tank-bubble__ring" />
            <span className="tank-bubble__inner">
              <img
                className="tank-bubble__img"
                src={tank.thumb}
                alt=""
                width="512"
                height="512"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
              <span className="tank-bubble__level">{tank.tier}</span>
              <span className="tank-bubble__class">{info.short}</span>
            </span>
            <span className="tank-bubble__caption">
              <strong>{tank.name}</strong>
              <small>
                {info.short} · {nation} · {tank.damage} α
              </small>
            </span>
          </a>
        )
      })}
    </div>
  )
}

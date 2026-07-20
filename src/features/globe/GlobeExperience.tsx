import { Canvas } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { Group, Quaternion, Vector3 } from 'three'
import { GlobeWorld } from './GlobeWorld'

export type GlobeExperienceProps = {
  selectedId: string
  onSelect: (id: string) => void
  motionEnabled: boolean
  className?: string
}

const Y_AXIS = new Vector3(0, 1, 0)
const X_AXIS = new Vector3(1, 0, 0)

export function GlobeExperience({
  selectedId,
  onSelect,
  motionEnabled,
  className,
}: GlobeExperienceProps) {
  const worldRef = useRef<Group>(null)
  const dragging = useRef(false)
  const dragged = useRef(false)
  const lastPointer = useRef({ x: 0, y: 0 })
  const distanceDragged = useRef(0)
  const yawVelocity = useRef(0)
  const pitchVelocity = useRef(0)
  const focusTarget = useRef<Quaternion | null>(null)
  const holdUntil = useRef(0)
  const [isDragging, setIsDragging] = useState(false)
  const dragQuaternion = useMemo(() => new Quaternion(), [])
  const pitchQuaternion = useMemo(() => new Quaternion(), [])

  const motion = useMemo(
    () => ({
      dragging,
      dragged,
      yawVelocity,
      pitchVelocity,
      focusTarget,
      holdUntil,
    }),
    [],
  )

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    dragging.current = true
    dragged.current = false
    distanceDragged.current = 0
    yawVelocity.current = 0
    pitchVelocity.current = 0
    focusTarget.current = null
    holdUntil.current = performance.now() + 2800
    lastPointer.current = { x: event.clientX, y: event.clientY }
    setIsDragging(true)

    if (event.target instanceof HTMLCanvasElement) {
      event.target.setPointerCapture(event.pointerId)
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current || !worldRef.current) return

    const deltaX = event.clientX - lastPointer.current.x
    const deltaY = event.clientY - lastPointer.current.y
    lastPointer.current = { x: event.clientX, y: event.clientY }
    distanceDragged.current += Math.abs(deltaX) + Math.abs(deltaY)
    if (distanceDragged.current > 4) dragged.current = true

    const yaw = deltaX * 0.0062
    const pitch = deltaY * 0.0048
    dragQuaternion.setFromAxisAngle(Y_AXIS, yaw)
    pitchQuaternion.setFromAxisAngle(X_AXIS, pitch)
    worldRef.current.quaternion.premultiply(dragQuaternion).premultiply(pitchQuaternion).normalize()

    yawVelocity.current = yaw
    pitchVelocity.current = pitch
  }

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return
    dragging.current = false
    holdUntil.current = performance.now() + 1500
    setIsDragging(false)

    if (!motionEnabled) {
      yawVelocity.current = 0
      pitchVelocity.current = 0
    }

    if (event.target instanceof HTMLCanvasElement && event.target.hasPointerCapture(event.pointerId)) {
      event.target.releasePointerCapture(event.pointerId)
    }
  }

  const containerStyle: CSSProperties = {
    position: 'relative',
    width: '100%',
    height: '100%',
    minHeight: '340px',
    overflow: 'hidden',
    cursor: isDragging ? 'grabbing' : 'grab',
    touchAction: 'pan-y pinch-zoom',
    userSelect: 'none',
    WebkitUserSelect: 'none',
  }

  return (
    <div
      className={className}
      style={containerStyle}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        aria-hidden="true"
        onCreated={({ gl }) => {
          gl.domElement.setAttribute('aria-hidden', 'true')
          gl.domElement.tabIndex = -1
        }}
        camera={{ position: [0, 0, 7.35], fov: 41, near: 0.1, far: 50 }}
        dpr={[1, 1.75]}
        shadows
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
        }}
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        <GlobeWorld
          selectedId={selectedId}
          onSelect={onSelect}
          motionEnabled={motionEnabled}
          worldRef={worldRef}
          motion={motion}
        />
      </Canvas>
    </div>
  )
}

export default GlobeExperience

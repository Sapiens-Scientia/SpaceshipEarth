import { Line, useCursor } from '@react-three/drei'
import { type ThreeEvent, useFrame, useThree } from '@react-three/fiber'
import {
  DoubleSide,
  Euler,
  Group,
  InstancedMesh,
  Matrix4,
  PerspectiveCamera,
  Quaternion,
  Vector3,
} from 'three'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { MutableRefObject, ReactNode, RefObject } from 'react'
import {
  CLOUD_CLUSTERS,
  createLandGeometry,
  focusQuaternion,
  GLOBE_RADIUS,
  HOTSPOTS,
  LAND_SHAPES,
  latLonToVector,
  surfaceQuaternion,
  TREE_POINTS,
  type HotspotDefinition,
} from './globeData'

const IVORY = '#f4eedc'
const INK = '#111817'
const COBALT = '#0665ba'
const SKY = '#65b9e8'
const ORANGE = '#ef4b20'
const OLIVE = '#849f3e'

type MotionRefs = {
  dragging: MutableRefObject<boolean>
  dragged: MutableRefObject<boolean>
  yawVelocity: MutableRefObject<number>
  pitchVelocity: MutableRefObject<number>
  focusTarget: MutableRefObject<Quaternion | null>
  holdUntil: MutableRefObject<number>
}

type GlobeWorldProps = {
  selectedId: string
  onSelect: (id: string) => void
  motionEnabled: boolean
  worldRef: RefObject<Group | null>
  motion: MotionRefs
}

type SurfaceAnchorProps = {
  lat: number
  lon: number
  radius?: number
  spin?: number
  children: ReactNode
}

function SurfaceAnchor({
  lat,
  lon,
  radius = GLOBE_RADIUS + 0.018,
  spin = 0,
  children,
}: SurfaceAnchorProps) {
  const position = useMemo(() => latLonToVector(lat, lon, radius), [lat, lon, radius])
  const quaternion = useMemo(() => surfaceQuaternion(lat, lon, spin), [lat, lon, spin])

  return (
    <group position={position} quaternion={quaternion}>
      {children}
    </group>
  )
}

function CameraRig() {
  const { camera, size } = useThree()

  useEffect(() => {
    const perspective = camera as PerspectiveCamera
    const aspect = size.width / Math.max(size.height, 1)
    const distance = aspect < 1 ? 7.7 + (1 - aspect) * 4.7 : 7.35
    perspective.position.set(0, 0.05, distance)
    perspective.fov = aspect < 0.72 ? 44 : 41
    perspective.near = 0.1
    perspective.far = 50
    perspective.lookAt(0, 0, 0)
    perspective.updateProjectionMatrix()
  }, [camera, size.height, size.width])

  return null
}

function LandMasses() {
  const geometries = useMemo(
    () => LAND_SHAPES.map((land) => createLandGeometry(land.points, GLOBE_RADIUS + 0.025)),
    [],
  )

  useEffect(
    () => () => {
      geometries.forEach((geometry) => geometry.dispose())
    },
    [geometries],
  )

  return (
    <group>
      {LAND_SHAPES.map((land, index) => (
        <mesh key={land.name} geometry={geometries[index]} castShadow receiveShadow>
          <meshStandardMaterial
            vertexColors
            flatShading
            roughness={0.91}
            metalness={0.01}
            polygonOffset
            polygonOffsetFactor={-1}
          />
        </mesh>
      ))}
    </group>
  )
}

function Forest() {
  const trunks = useRef<InstancedMesh>(null)
  const crowns = useRef<InstancedMesh>(null)

  useLayoutEffect(() => {
    const matrix = new Matrix4()
    const position = new Vector3()
    const scale = new Vector3()

    TREE_POINTS.forEach((tree, index) => {
      const normal = latLonToVector(tree.lat, tree.lon).normalize()
      const rotation = surfaceQuaternion(tree.lat, tree.lon, index * 0.71)

      position.copy(normal).multiplyScalar(GLOBE_RADIUS + 0.09 * tree.scale)
      scale.set(0.055 * tree.scale, 0.18 * tree.scale, 0.055 * tree.scale)
      matrix.compose(position, rotation, scale)
      trunks.current?.setMatrixAt(index, matrix)

      position.copy(normal).multiplyScalar(GLOBE_RADIUS + 0.28 * tree.scale)
      scale.set(0.19 * tree.scale, 0.34 * tree.scale, 0.19 * tree.scale)
      matrix.compose(position, rotation, scale)
      crowns.current?.setMatrixAt(index, matrix)
    })

    if (trunks.current) trunks.current.instanceMatrix.needsUpdate = true
    if (crowns.current) crowns.current.instanceMatrix.needsUpdate = true
  }, [])

  return (
    <group>
      <instancedMesh ref={trunks} args={[undefined, undefined, TREE_POINTS.length]} castShadow>
        <cylinderGeometry args={[1, 1.15, 1, 7]} />
        <meshStandardMaterial color="#775d38" roughness={0.95} flatShading />
      </instancedMesh>
      <instancedMesh ref={crowns} args={[undefined, undefined, TREE_POINTS.length]} castShadow>
        <coneGeometry args={[1, 1, 7]} />
        <meshStandardMaterial color="#496f2e" roughness={0.95} flatShading />
      </instancedMesh>
    </group>
  )
}

function Clouds({ motionEnabled }: { motionEnabled: boolean }) {
  const puffs = useRef<InstancedMesh>(null)
  const cloudGroup = useRef<Group>(null)
  const puffData = useMemo(() => {
    const offsets = [
      { x: -0.24, y: 0, s: 0.78 },
      { x: -0.06, y: 0.04, s: 1.08 },
      { x: 0.17, y: 0.015, s: 0.93 },
      { x: 0.02, y: -0.06, s: 0.82 },
    ]

    return CLOUD_CLUSTERS.flatMap((cloud) => {
      const normal = latLonToVector(cloud.lat, cloud.lon).normalize()
      const lon = (cloud.lon * Math.PI) / 180
      const east = new Vector3(Math.cos(lon), 0, -Math.sin(lon)).normalize()
      const north = new Vector3().crossVectors(normal, east).normalize()
      const orientation = surfaceQuaternion(cloud.lat, cloud.lon, cloud.spin)

      return offsets.map((offset) => ({
        position: normal
          .clone()
          .multiplyScalar(GLOBE_RADIUS + 0.29)
          .addScaledVector(east, offset.x * cloud.scale)
          .addScaledVector(north, offset.y * cloud.scale),
        rotation: orientation,
        scale: new Vector3(
          0.22 * offset.s * cloud.scale,
          0.15 * offset.s * cloud.scale,
          0.19 * offset.s * cloud.scale,
        ),
      }))
    })
  }, [])

  useLayoutEffect(() => {
    const matrix = new Matrix4()
    puffData.forEach((puff, index) => {
      matrix.compose(puff.position, puff.rotation, puff.scale)
      puffs.current?.setMatrixAt(index, matrix)
    })
    if (puffs.current) puffs.current.instanceMatrix.needsUpdate = true
  }, [puffData])

  useFrame(({ clock }) => {
    if (motionEnabled && cloudGroup.current) {
      cloudGroup.current.rotation.y = Math.sin(clock.elapsedTime * 0.14) * 0.018
    }
  })

  return (
    <group ref={cloudGroup}>
      <instancedMesh ref={puffs} args={[undefined, undefined, puffData.length]} castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={IVORY} roughness={0.95} flatShading />
      </instancedMesh>
    </group>
  )
}

function GeodesicDome({ lat, lon, scale = 1, spin = 0 }: { lat: number; lon: number; scale?: number; spin?: number }) {
  return (
    <SurfaceAnchor lat={lat} lon={lon} spin={spin}>
      <group scale={scale}>
        <mesh position={[0, 0.018, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.37, 0.4, 0.055, 12]} />
          <meshStandardMaterial color="#c7b998" roughness={0.9} flatShading />
        </mesh>
        <mesh position={[0, 0.045, 0]} castShadow>
          <sphereGeometry args={[0.37, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={IVORY} roughness={0.78} flatShading transparent opacity={0.9} />
        </mesh>
        <mesh position={[0, 0.045, 0]} scale={1.012}>
          <sphereGeometry args={[0.37, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial color={COBALT} wireframe transparent opacity={0.54} depthWrite={false} />
        </mesh>
      </group>
    </SurfaceAnchor>
  )
}

function WindTurbine({ lat, lon, scale = 1, spin = 0 }: { lat: number; lon: number; scale?: number; spin?: number }) {
  return (
    <SurfaceAnchor lat={lat} lon={lon} spin={spin}>
      <group scale={scale}>
        <mesh position={[0, 0.38, 0]} castShadow>
          <cylinderGeometry args={[0.026, 0.075, 0.76, 7]} />
          <meshStandardMaterial color={IVORY} roughness={0.75} flatShading />
        </mesh>
        <mesh position={[0, 0.78, 0.015]} castShadow>
          <icosahedronGeometry args={[0.075, 1]} />
          <meshStandardMaterial color="#d6d0bf" roughness={0.7} flatShading />
        </mesh>
        {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle) => (
          <group key={angle} position={[0, 0.78, 0.04]} rotation={[0, 0, angle]}>
            <mesh position={[0, 0.19, 0]} rotation={[0, 0, -0.09]} castShadow>
              <boxGeometry args={[0.052, 0.34, 0.026]} />
              <meshStandardMaterial color={IVORY} roughness={0.78} flatShading />
            </mesh>
          </group>
        ))}
      </group>
    </SurfaceAnchor>
  )
}

function SolarPanel({ lat, lon, scale = 1, spin = 0 }: { lat: number; lon: number; scale?: number; spin?: number }) {
  return (
    <SurfaceAnchor lat={lat} lon={lon} spin={spin}>
      <group scale={scale}>
        <mesh position={[0, 0.11, 0]} castShadow>
          <cylinderGeometry args={[0.035, 0.055, 0.22, 7]} />
          <meshStandardMaterial color="#b9aa88" roughness={0.9} />
        </mesh>
        <group position={[0, 0.25, 0]} rotation={[0.22, 0, -0.22]}>
          <mesh castShadow>
            <boxGeometry args={[0.58, 0.045, 0.38]} />
            <meshStandardMaterial color="#d9d0b9" roughness={0.8} />
          </mesh>
          {[-0.19, 0, 0.19].map((x) =>
            [-0.1, 0.1].map((z) => (
              <mesh key={`${x}-${z}`} position={[x, 0.028, z]} castShadow>
                <boxGeometry args={[0.165, 0.015, 0.16]} />
                <meshStandardMaterial color="#135a9e" roughness={0.66} metalness={0.12} />
              </mesh>
            )),
          )}
        </group>
      </group>
    </SurfaceAnchor>
  )
}

function Capsule({ lat, lon, scale = 1, spin = 0 }: { lat: number; lon: number; scale?: number; spin?: number }) {
  return (
    <SurfaceAnchor lat={lat} lon={lon} spin={spin}>
      <group scale={scale} position={[0, 0.18, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh castShadow>
          <capsuleGeometry args={[0.17, 0.38, 5, 12]} />
          <meshStandardMaterial color={ORANGE} roughness={0.58} flatShading />
        </mesh>
        <mesh position={[0, 0.08, 0.145]} scale={[1, 0.6, 0.25]} castShadow>
          <icosahedronGeometry args={[0.14, 2]} />
          <meshStandardMaterial color="#172d34" roughness={0.34} metalness={0.3} flatShading />
        </mesh>
        <mesh position={[0, -0.31, 0]}>
          <cylinderGeometry args={[0.1, 0.14, 0.07, 10]} />
          <meshStandardMaterial color="#cabd9d" roughness={0.8} />
        </mesh>
      </group>
    </SurfaceAnchor>
  )
}

function SynergySculpture() {
  return (
    <SurfaceAnchor lat={4} lon={24} spin={0.35}>
      <group position={[0, 0.18, 0]} scale={0.82}>
        <mesh position={[0, -0.12, 0]} castShadow>
          <cylinderGeometry args={[0.34, 0.39, 0.08, 14]} />
          <meshStandardMaterial color="#c7b998" roughness={0.88} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.18, 0]} position={[-0.09, 0.04, 0]} castShadow>
          <torusGeometry args={[0.2, 0.075, 8, 18]} />
          <meshStandardMaterial color={COBALT} roughness={0.58} flatShading />
        </mesh>
        <mesh rotation={[Math.PI / 2, -0.18, 0]} position={[0.11, 0.07, 0]} castShadow>
          <torusGeometry args={[0.2, 0.075, 8, 18]} />
          <meshStandardMaterial color={ORANGE} roughness={0.58} flatShading />
        </mesh>
        <mesh position={[-0.02, 0.31, 0.03]} castShadow>
          <icosahedronGeometry args={[0.09, 2]} />
          <meshStandardMaterial color={IVORY} roughness={0.9} flatShading />
        </mesh>
      </group>
    </SurfaceAnchor>
  )
}

function Crew() {
  const colors = [IVORY, '#d8a65b', COBALT, ORANGE]
  return (
    <SurfaceAnchor lat={-34} lon={-60} spin={0.12}>
      <group position={[0, 0.08, 0]} scale={0.75}>
        <mesh position={[0, -0.015, 0]} castShadow>
          <cylinderGeometry args={[0.43, 0.46, 0.07, 14]} />
          <meshStandardMaterial color="#c7b998" roughness={0.9} />
        </mesh>
        {colors.map((color, index) => {
          const x = (index - 1.5) * 0.18
          return (
            <group key={color} position={[x, 0.08, 0]}>
              <mesh position={[0, 0.14, 0]} castShadow>
                <capsuleGeometry args={[0.055, 0.11, 3, 7]} />
                <meshStandardMaterial color={color} roughness={0.8} flatShading />
              </mesh>
              <mesh position={[0, 0.31, 0]} castShadow>
                <icosahedronGeometry args={[0.075, 2]} />
                <meshStandardMaterial color={index === 1 ? '#7b4c2d' : '#b87343'} roughness={0.92} />
              </mesh>
            </group>
          )
        })}
      </group>
    </SurfaceAnchor>
  )
}

function DetailLandmarks() {
  return (
    <group>
      <GeodesicDome lat={51} lon={-5} scale={1.08} spin={0.2} />
      <GeodesicDome lat={36} lon={134} scale={0.7} spin={-0.2} />
      <GeodesicDome lat={-18} lon={-47} scale={0.62} spin={0.4} />

      <WindTurbine lat={26} lon={-79} scale={0.74} spin={0.25} />
      <WindTurbine lat={55} lon={42} scale={0.64} spin={-0.4} />
      <WindTurbine lat={-31} lon={145} scale={0.56} spin={0.55} />

      <SolarPanel lat={-27} lon={25} scale={0.74} spin={0.2} />
      <SolarPanel lat={22} lon={112} scale={0.58} spin={-0.15} />
      <SolarPanel lat={34} lon={-108} scale={0.52} spin={0.45} />

      <Capsule lat={27} lon={82} scale={0.9} spin={-0.42} />
      <SynergySculpture />
      <Crew />
    </group>
  )
}

function OrbitalArcs() {
  const arcs = useMemo(() => {
    const makeArc = (
      radiusX: number,
      radiusY: number,
      from: number,
      to: number,
      rotation: [number, number, number],
    ) => {
      const points: Vector3[] = []
      const q = new Quaternion().setFromEuler(new Euler(rotation[0], rotation[1], rotation[2], 'XYZ'))
      for (let index = 0; index <= 76; index += 1) {
        const t = from + ((to - from) * index) / 76
        points.push(new Vector3(Math.cos(t) * radiusX, Math.sin(t) * radiusY, 0).applyQuaternion(q))
      }
      return points
    }

    return [
      makeArc(2.82, 2.53, -0.18, Math.PI * 1.05, [0.28, 0.22, -0.12]),
      makeArc(2.72, 2.91, Math.PI * 0.54, Math.PI * 1.72, [-0.42, 0.48, 0.26]),
      makeArc(2.58, 2.77, -Math.PI * 0.4, Math.PI * 0.43, [0.64, -0.25, -0.24]),
    ]
  }, [])

  return (
    <group>
      <Line points={arcs[0]} color={INK} lineWidth={0.7} transparent opacity={0.34} />
      <Line points={arcs[1]} color={COBALT} lineWidth={0.8} transparent opacity={0.33} dashed dashScale={18} dashSize={0.35} gapSize={0.3} />
      <Line points={arcs[2]} color={ORANGE} lineWidth={0.9} transparent opacity={0.44} />
      <mesh position={arcs[0][arcs[0].length - 1]}>
        <sphereGeometry args={[0.038, 8, 6]} />
        <meshBasicMaterial color={INK} />
      </mesh>
      <mesh position={arcs[2][0]}>
        <sphereGeometry args={[0.05, 8, 6]} />
        <meshBasicMaterial color={ORANGE} />
      </mesh>
    </group>
  )
}

type HotspotProps = {
  hotspot: HotspotDefinition
  selected: boolean
  motionEnabled: boolean
  dragged: MutableRefObject<boolean>
  onSelect: (id: string) => void
}

function Hotspot({ hotspot, selected, motionEnabled, dragged, onSelect }: HotspotProps) {
  const [hovered, setHovered] = useState(false)
  const pulse = useRef<Group>(null)
  useCursor(hovered)

  useFrame(({ clock }) => {
    if (!pulse.current) return
    const animatedScale = selected && motionEnabled ? 1 + Math.sin(clock.elapsedTime * 3.2) * 0.12 : 1
    pulse.current.scale.setScalar(animatedScale)
    pulse.current.rotation.y += motionEnabled ? 0.004 : 0
  })

  const select = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    if (!dragged.current) onSelect(hotspot.id)
  }

  return (
    <SurfaceAnchor lat={hotspot.lat} lon={hotspot.lon} radius={GLOBE_RADIUS + 0.47}>
      <group
        ref={pulse}
        onPointerOver={(event) => {
          event.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
        onClick={select}
      >
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[selected ? 0.16 : 0.13, selected ? 0.025 : 0.016, 8, 24]} />
          <meshBasicMaterial color={selected ? ORANGE : hotspot.color} depthWrite={false} />
        </mesh>
        <mesh position={[0, 0.028, 0]} scale={selected ? 1.2 : 1}>
          <icosahedronGeometry args={[0.055, 1]} />
          <meshStandardMaterial color={selected ? IVORY : hotspot.color} roughness={0.75} flatShading />
        </mesh>
        <mesh visible={false}>
          <sphereGeometry args={[0.22, 8, 6]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      </group>
    </SurfaceAnchor>
  )
}

function Hotspots({
  selectedId,
  motionEnabled,
  dragged,
  onSelect,
}: Pick<GlobeWorldProps, 'selectedId' | 'motionEnabled' | 'onSelect'> & {
  dragged: MutableRefObject<boolean>
}) {
  return (
    <group>
      {HOTSPOTS.map((hotspot) => (
        <Hotspot
          key={hotspot.id}
          hotspot={hotspot}
          selected={selectedId === hotspot.id}
          motionEnabled={motionEnabled}
          dragged={dragged}
          onSelect={onSelect}
        />
      ))}
    </group>
  )
}

function WorldMotion({ selectedId, motionEnabled, worldRef, motion }: Omit<GlobeWorldProps, 'onSelect'>) {
  const yaw = useMemo(() => new Quaternion(), [])
  const pitch = useMemo(() => new Quaternion(), [])
  const yAxis = useMemo(() => new Vector3(0, 1, 0), [])
  const xAxis = useMemo(() => new Vector3(1, 0, 0), [])

  useEffect(() => {
    const hotspot = HOTSPOTS.find((entry) => entry.id === selectedId)
    if (!hotspot || !worldRef.current) return

    const target = focusQuaternion(hotspot)
    motion.holdUntil.current = performance.now() + (motionEnabled ? 4200 : 0)
    if (motionEnabled) {
      motion.focusTarget.current = target
    } else {
      worldRef.current.quaternion.copy(target)
      motion.focusTarget.current = null
    }
  }, [motion, motionEnabled, selectedId, worldRef])

  useFrame((_, delta) => {
    const world = worldRef.current
    if (!world) return

    const target = motion.focusTarget.current
    if (target) {
      const alpha = 1 - Math.exp(-delta * 3.4)
      world.quaternion.slerp(target, alpha)
      if (world.quaternion.angleTo(target) < 0.005) {
        world.quaternion.copy(target)
        motion.focusTarget.current = null
      }
      return
    }

    if (motion.dragging.current || !motionEnabled) return

    const hasInertia =
      Math.abs(motion.yawVelocity.current) > 0.00004 ||
      Math.abs(motion.pitchVelocity.current) > 0.00004

    if (hasInertia) {
      yaw.setFromAxisAngle(yAxis, motion.yawVelocity.current)
      pitch.setFromAxisAngle(xAxis, motion.pitchVelocity.current)
      world.quaternion.premultiply(yaw).premultiply(pitch).normalize()
      const damping = Math.exp(-delta * 5.6)
      motion.yawVelocity.current *= damping
      motion.pitchVelocity.current *= damping
      return
    }

    if (performance.now() > motion.holdUntil.current) {
      yaw.setFromAxisAngle(yAxis, delta * 0.075)
      world.quaternion.premultiply(yaw).normalize()
    }
  })

  return null
}

export function GlobeWorld({ selectedId, onSelect, motionEnabled, worldRef, motion }: GlobeWorldProps) {
  return (
    <>
      <CameraRig />
      <ambientLight intensity={0.68} />
      <hemisphereLight color="#fff9e9" groundColor="#163e58" intensity={1.15} />
      <directionalLight
        position={[-4.5, 6.5, 6]}
        intensity={2.3}
        color="#fff5dc"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={16}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[5, -2, -4]} intensity={0.74} color={SKY} />

      <group ref={worldRef} rotation={[-0.09, -0.18, -0.025]}>
        <OrbitalArcs />

        <mesh castShadow receiveShadow>
          <icosahedronGeometry args={[GLOBE_RADIUS, 5]} />
          <meshStandardMaterial color={COBALT} roughness={0.83} metalness={0.03} flatShading />
        </mesh>
        <mesh scale={1.008}>
          <icosahedronGeometry args={[GLOBE_RADIUS, 2]} />
          <meshBasicMaterial color="#b5e1ef" wireframe transparent opacity={0.21} depthWrite={false} />
        </mesh>
        <mesh scale={1.045}>
          <icosahedronGeometry args={[GLOBE_RADIUS, 3]} />
          <meshBasicMaterial color={IVORY} wireframe transparent opacity={0.11} depthWrite={false} />
        </mesh>
        <mesh scale={1.075}>
          <sphereGeometry args={[GLOBE_RADIUS, 32, 20]} />
          <meshBasicMaterial
            color={SKY}
            transparent
            opacity={0.035}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>

        <LandMasses />
        <Forest />
        <Clouds motionEnabled={motionEnabled} />
        <DetailLandmarks />
        <Hotspots
          selectedId={selectedId}
          onSelect={onSelect}
          motionEnabled={motionEnabled}
          dragged={motion.dragged}
        />
      </group>

      <WorldMotion
        selectedId={selectedId}
        motionEnabled={motionEnabled}
        worldRef={worldRef}
        motion={motion}
      />
    </>
  )
}

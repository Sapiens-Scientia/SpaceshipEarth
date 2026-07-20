import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Quaternion,
  ShapeUtils,
  Vector2,
  Vector3,
} from 'three'

export type PrincipleId =
  | 'whole'
  | 'less'
  | 'synergy'
  | 'sunlight'
  | 'anticipate'
  | 'everyone'

export type SurfacePoint = {
  lat: number
  lon: number
}

export type HotspotDefinition = SurfacePoint & {
  id: PrincipleId
  color: string
}

export const GLOBE_RADIUS = 2.08

export const HOTSPOTS: HotspotDefinition[] = [
  { id: 'whole', lat: 51, lon: -5, color: '#f5f0df' },
  { id: 'less', lat: 26, lon: -79, color: '#56aee8' },
  { id: 'synergy', lat: 4, lon: 24, color: '#f04a20' },
  { id: 'sunlight', lat: -27, lon: 25, color: '#f2b22f' },
  { id: 'anticipate', lat: 27, lon: 82, color: '#f04a20' },
  { id: 'everyone', lat: -34, lon: -60, color: '#f5f0df' },
]

export const LAND_SHAPES: Array<{ name: string; points: Array<[number, number]> }> = [
  {
    name: 'north-america',
    points: [
      [-168, 64],
      [-145, 72],
      [-123, 69],
      [-108, 76],
      [-88, 68],
      [-63, 52],
      [-79, 35],
      [-96, 19],
      [-111, 25],
      [-126, 42],
      [-153, 54],
    ],
  },
  {
    name: 'south-america',
    points: [
      [-81, 12],
      [-63, 13],
      [-48, 3],
      [-38, -16],
      [-51, -38],
      [-67, -56],
      [-73, -32],
      [-80, -8],
    ],
  },
  {
    name: 'eurasia',
    points: [
      [-11, 36],
      [-7, 53],
      [10, 67],
      [37, 72],
      [67, 76],
      [100, 72],
      [137, 63],
      [160, 48],
      [145, 33],
      [120, 20],
      [104, 7],
      [82, 20],
      [69, 8],
      [51, 18],
      [39, 32],
      [25, 38],
      [12, 34],
    ],
  },
  {
    name: 'africa',
    points: [
      [-18, 34],
      [6, 38],
      [30, 33],
      [49, 12],
      [42, -13],
      [25, -35],
      [6, -34],
      [-11, -7],
    ],
  },
  {
    name: 'australia',
    points: [
      [112, -11],
      [137, -10],
      [154, -20],
      [151, -37],
      [130, -44],
      [114, -32],
    ],
  },
  {
    name: 'greenland',
    points: [
      [-60, 79],
      [-27, 82],
      [-19, 70],
      [-39, 58],
      [-58, 63],
    ],
  },
  {
    name: 'madagascar',
    points: [
      [47, -13],
      [51, -19],
      [49, -27],
      [44, -24],
    ],
  },
]

export const TREE_POINTS: Array<SurfacePoint & { scale: number }> = [
  { lat: 56, lon: -122, scale: 1.1 },
  { lat: 44, lon: -106, scale: 0.9 },
  { lat: 39, lon: -92, scale: 1.2 },
  { lat: 55, lon: 12, scale: 1.1 },
  { lat: 49, lon: 25, scale: 0.88 },
  { lat: 57, lon: 48, scale: 1.25 },
  { lat: 51, lon: 76, scale: 0.92 },
  { lat: 45, lon: 108, scale: 1.08 },
  { lat: 27, lon: 103, scale: 0.9 },
  { lat: 8, lon: 15, scale: 1.15 },
  { lat: -4, lon: 25, scale: 0.82 },
  { lat: -18, lon: 27, scale: 1.18 },
  { lat: -27, lon: 135, scale: 0.95 },
  { lat: -36, lon: 145, scale: 1.12 },
  { lat: 3, lon: -63, scale: 1.15 },
  { lat: -12, lon: -58, scale: 0.82 },
  { lat: -28, lon: -64, scale: 1.08 },
  { lat: 63, lon: -7, scale: 0.84 },
]

export const CLOUD_CLUSTERS: Array<SurfacePoint & { scale: number; spin: number }> = [
  { lat: 44, lon: -48, scale: 1, spin: 0.2 },
  { lat: 11, lon: -136, scale: 0.82, spin: -0.5 },
  { lat: 62, lon: 73, scale: 0.9, spin: 0.8 },
  { lat: -8, lon: 92, scale: 1.05, spin: 0.1 },
  { lat: -43, lon: -14, scale: 0.76, spin: -0.3 },
]

export function latLonToVector(lat: number, lon: number, radius = 1): Vector3 {
  const phi = (lat * Math.PI) / 180
  const theta = (lon * Math.PI) / 180

  return new Vector3(
    radius * Math.cos(phi) * Math.sin(theta),
    radius * Math.sin(phi),
    radius * Math.cos(phi) * Math.cos(theta),
  )
}

export function surfaceQuaternion(lat: number, lon: number, spin = 0): Quaternion {
  const normal = latLonToVector(lat, lon).normalize()
  const quaternion = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), normal)
  quaternion.multiply(new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), spin))
  return quaternion
}

export function focusQuaternion(point: SurfacePoint): Quaternion {
  const source = latLonToVector(point.lat, point.lon).normalize()
  const destination = new Vector3(0.08, 0.045, 1).normalize()
  return new Quaternion().setFromUnitVectors(source, destination)
}

function midpoint(a: Vector2, b: Vector2): Vector2 {
  return new Vector2((a.x + b.x) / 2, (a.y + b.y) / 2)
}

function subdivideTriangle(
  a: Vector2,
  b: Vector2,
  c: Vector2,
  depth: number,
  triangles: Array<[Vector2, Vector2, Vector2]>,
) {
  if (depth <= 0) {
    triangles.push([a, b, c])
    return
  }

  const ab = midpoint(a, b)
  const bc = midpoint(b, c)
  const ca = midpoint(c, a)

  subdivideTriangle(a, ab, ca, depth - 1, triangles)
  subdivideTriangle(ab, b, bc, depth - 1, triangles)
  subdivideTriangle(ca, bc, c, depth - 1, triangles)
  subdivideTriangle(ab, bc, ca, depth - 1, triangles)
}

export function createLandGeometry(points: Array<[number, number]>, radius: number): BufferGeometry {
  const contour = points.map(([lon, lat]) => new Vector2(lon, lat))
  const indexedTriangles = ShapeUtils.triangulateShape(contour, [])
  const triangles: Array<[Vector2, Vector2, Vector2]> = []

  indexedTriangles.forEach(([a, b, c]) => {
    // A second subdivision keeps broad land triangles just above the faceted
    // ocean instead of letting their flat chords disappear into the globe.
    subdivideTriangle(contour[a], contour[b], contour[c], 2, triangles)
  })

  const positions: number[] = []
  const colors: number[] = []
  const palette = ['#849f3e', '#94ad4b', '#738c35', '#a4b958']

  triangles.forEach((triangle, triangleIndex) => {
    const faceColor = new Color(palette[triangleIndex % palette.length])
    triangle.forEach((point) => {
      const projected = latLonToVector(point.y, point.x, radius)
      positions.push(projected.x, projected.y, projected.z)
      colors.push(faceColor.r, faceColor.g, faceColor.b)
    })
  })

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3))
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3))
  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()
  return geometry
}

import { type Coords, coordsToVector3 } from "react-three-map"
import { type Vector3Tuple } from "three"

export function coordinatesToVectorPosition(
  coordinate: [number, number][],
  origin: Coords
): Vector3Tuple[] {
  return coordinate.map((p) => {
    const point: Coords = { latitude: p[1], longitude: p[0] }
    return coordsToVector3(point, origin)
  })
}

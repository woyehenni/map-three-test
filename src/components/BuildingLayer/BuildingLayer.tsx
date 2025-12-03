import { TransformControls } from "@react-three/drei"
import { useGLTF } from "@react-three/drei/native"
import { useEffect, useMemo, useRef } from "react"
import { useMap, vector3ToCoords, type Coords } from "react-three-map"
import { MathUtils, Object3D, type Vector3Tuple } from "three"

export default function BuildingLayer({
  origin,
  name,
  position,
  url,
  rotation,
  selected,
  onSelect,
  onDeselect,
}: {
  origin: Coords
  name: string
  position: Vector3Tuple
  url: string
  rotation: number[]
  selected?: boolean
  onSelect: () => void
  onDeselect: () => void
}) {
  console.log("🚀 ~ BuildingLayer ~ selected:", selected)
  const gltf = useGLTF(url)
  const meshRef = useRef<Object3D>(null)
  const transformRef = useRef<any>(null!)
  const scene = useMemo(() => gltf.scene.clone(), [gltf.scene])

  const map = useMap() // 获取 MapLibre 地图实例

  const disableMapDrag = () => map.dragPan.disable()
  const enableMapDrag = () => map.dragPan.enable()

  const printPositionAndHeading = () => {
    if (!meshRef.current || !map) return

    const pos = meshRef.current.position
    const { longitude, latitude } = vector3ToCoords(
      pos as unknown as Vector3Tuple,
      origin
    )
    console.log(
      "🚀 ~ printPositionAndHeading ~ meshRef.current.rotation:",
      meshRef.current.rotation
    )
    const heading = MathUtils.radToDeg(meshRef.current.rotation.y)

    // console.clear()
    console.log("当前模型位置与朝向：")
    console.log(`经度 (lng): ${longitude.toFixed(6)}`)
    console.log(`纬度 (lat): ${latitude.toFixed(6)}`)
    console.log(`朝向 (heading): ${heading.toFixed(2)}°`)
  }

  //   useEffect(() => {
  //     if (!groupRef.current) return
  //     groupRef.current.position.copy(position)
  //     groupRef.current.rotation.y =rotation[1]
  //   }, [])
  useEffect(() => {
    const onKey = (e: any) => {
      if (!transformRef.current) return

      if (e.key === "t") transformRef.current.setMode("translate")
      if (e.key === "r") transformRef.current.setMode("rotate")
      if (e.key === "s") transformRef.current.setMode("scale")
    }

    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      {/* <group ref={groupRef}> */}
      {selected && (
        <TransformControls
          ref={transformRef}
          object={meshRef.current || undefined}
          mode="translate"
          onMouseDown={disableMapDrag}
          onMouseUp={enableMapDrag}
          onChange={printPositionAndHeading}
        ></TransformControls>
      )}
      <primitive
        ref={meshRef}
        onClick={(e: any) => {
          e.stopPropagation() // 阻止事件冒泡到地图
          console.log("🚀 ~ onClick ~ name:", name)
          onSelect()
        }}
        position={position}
        scale={2.4}
        rotation={rotation}
        object={scene}
        dispose={null}
        onPointerMissed={() => {
          // 点击空白处取消选中（可选）
          onDeselect()
        }}
      />
      {/* </group> */}
    </>
  )
}

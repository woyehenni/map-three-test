import MapLibre from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"
import { memo, useRef, useState } from "react"
import Map, { type MapRef } from "react-map-gl/maplibre"
import { Canvas, coordsToVector3, type Coords } from "react-three-map/maplibre"

import BuildingLayer from "../../BuildingLayer/BuildingLayer"
import GeojsonBuilding from "../../GeojsonBuilding/GeojsonBuilding"
import { MathUtils } from "three"

export const StoryMaplibre = memo(({ origin }: { origin: Coords }) => {
  const mapRef = useRef<MapRef>(null)

  const MapStyle = {
    darkNolabels:
      "https://basemaps.cartocdn.com/gl/dark-matter-nolabels-gl-style/style.json",
    mapbox: `https://api.mapbox.com/styles/v1/mapbox/dark-v11?access_token=${
      import.meta.env.VITE_MAPBOX_TOKEN
    }`,
  }

  const mapStyle = MapStyle.darkNolabels
  // const [style, setStyle] = useState<any>(mapStyle)

  const [selectedId, setSelectedId] = useState<string | null>(null) // 当前被选中的模型
  // const sanitizeStyle = (s: any) => {
  //   if (!s || typeof s !== "object") return s
  //   const copy: any = { ...s }

  //   // Remove top-level properties that MapLibre's style parser may not expect
  //   delete copy.projection
  //   delete copy.owner
  //   delete copy.id
  //   delete copy.created
  //   delete copy.modified
  //   delete copy.draft
  //   delete copy.visibility
  //   delete copy.metadata

  //   // Remove metadata from layers (Mapbox includes `metadata` which isn't needed)
  //   if (Array.isArray(copy.layers)) {
  //     copy.layers = copy.layers.map((layer: any) => {
  //       if (!layer || typeof layer !== "object") return layer
  //       const { metadata, ...rest } = layer
  //       return rest
  //     })
  //   }

  //   const token = import.meta.env.VITE_MAPBOX_TOKEN

  //   // Convert mapbox:// sprite/glyphs URLs to https endpoints that the browser can fetch
  //   if (typeof copy.sprite === "string" && copy.sprite.startsWith("mapbox://sprites/")) {
  //     const rest = copy.sprite.replace("mapbox://sprites/", "") // e.g. mapbox/dark-v11
  //     copy.sprite = `https://api.mapbox.com/styles/v1/${rest}/sprite?access_token=${token}`
  //   }

  //   if (typeof copy.glyphs === "string" && copy.glyphs.startsWith("mapbox://fonts/")) {
  //     // mapbox://fonts/{owner}/{fontstack}/{range}.pbf -> https://api.mapbox.com/fonts/v1/{owner}/{fontstack}/{range}.pbf?access_token=
  //     copy.glyphs = copy.glyphs.replace(/^mapbox:\/\/fonts\//, "https://api.mapbox.com/fonts/v1/")
  //     if (token) copy.glyphs += (copy.glyphs.includes("?") ? "&" : "?") + `access_token=${token}`
  //   }

  //   // Convert mapbox:// source urls to tiles arrays using Mapbox v4 tiles API
  //   if (copy.sources && typeof copy.sources === "object") {
  //     for (const [k, src] of Object.entries(copy.sources)) {
  //       if (src && typeof src === "object" && typeof (src as any).url === "string" && (src as any).url.startsWith("mapbox://")) {
  //         const urlVal = (src as any).url.replace("mapbox://", "") // may contain commas
  //         const tilesets = urlVal.split(",")
  //         const tiles: string[] = tilesets.map((ts) => `https://api.mapbox.com/v4/${ts}/{z}/{x}/{y}.vector.pbf?access_token=${token}`)
  //         ;(copy.sources as any)[k] = {
  //           type: "vector",
  //           tiles,
  //           // keep any existing 'minzoom'/'maxzoom' if present on original source
  //           ...(src as any).minzoom ? { minzoom: (src as any).minzoom } : {},
  //           ...(src as any).maxzoom ? { maxzoom: (src as any).maxzoom } : {},
  //         }
  //       }
  //     }
  //   }

  //   return copy
  // }

  // useEffect(() => {
  //   let mounted = true

  //   const loadAndSanitize = async () => {
  //     try {
  //       if (typeof mapStyle === "string" && /^https?:\/\//.test(mapStyle)) {
  //         const res = await fetch(mapStyle)
  //         if (!res.ok) throw new Error(`Failed to fetch style: ${res.status}`)
  //         const json = await res.json()
  //         const sanitized = sanitizeStyle(json)
  //         if (mounted) setStyle(sanitized)
  //         return
  //       }
  //       if (mounted) setStyle(mapStyle)
  //     } catch (e) {
  //       console.warn("Error loading map style, falling back to original style:", e)
  //       if (mounted) setStyle(mapStyle)
  //     }
  //   }

  //   loadAndSanitize()
  //   return () => {
  //     mounted = false
  //   }
  // }, [mapStyle])

  const _buildings = [
    {
      name: "SO2",
      coordinate: {
        longitude: 121.441174,
        latitude: 38.858218,
      },
      heading: 200,
      url: "https://3d-map.s3.jp-tok.cloud-object-storage.appdomain.cloud/iocc/china/dalian/models/dltd-so3.glb",
    },
    {
      name: "SO3",
      coordinate: {
        longitude: 121.443368,
        latitude: 38.857796,
      },
      heading: 20,
      url: "https://3d-map.s3.jp-tok.cloud-object-storage.appdomain.cloud/iocc/china/dalian/models/dltd-so3.glb",
    },
    {
      name: "SO4",
      coordinate: {
        longitude: 121.442425,
        latitude: 38.858619,
      },
      heading: 200,
      url: "https://3d-map.s3.jp-tok.cloud-object-storage.appdomain.cloud/iocc/china/dalian/models/dltd-so3.glb",
    },
  ]
  const buildings = _buildings.map((b) => ({
    position: coordsToVector3(b.coordinate, origin),
    name: b.name,
    url: b.url,
    rotation: [0, MathUtils.degToRad(b.heading), 0],
  }))
  console.log("🚀 ~ buildings:", buildings)

  const pointPosition = coordsToVector3(
    {
      longitude: 121.4423978,
      latitude: 38.85804,
    },
    origin
  )
  console.log('🚀 ~ pointPosition:', pointPosition);

  return (
    <div style={{ height: "100vh", position: "relative" }}>
      <Map
        ref={mapRef}
        mapLib={MapLibre}
        initialViewState={{
          ...origin,
          zoom: 13,
        }}
        maxPitch={85}
        mapStyle={mapStyle}
        attributionControl={false}
        // maxZoom={15}
        // maxZoom={15}
        projection={"globe"}
        canvasContextAttributes={{
          antialias: true,
        }}
        maxCanvasSize={[5120, 5120]}
        sky={{
          "atmosphere-blend": [
            "interpolate",
            ["linear"],
            ["zoom"],
            0,
            1,
            5,
            1,
            7,
            0,
          ],
        }}
        // light={{
        //   anchor: "map",
        //   color: "white",
        //   intensity: 0.5,
        //   position: light
        // }}
      >
        <Canvas {...origin} overlay={true} shadows>
          {/* <ambientLight intensity={0.1} /> */}
          <pointLight position={pointPosition} intensity={800} color={'#FF0000'} distance={100} />
          <GeojsonBuilding />
          {buildings.map((b) => (
            <BuildingLayer
              key={b.name!}
              origin={origin}
              {...b}
              selected={selectedId === b.name}
              onSelect={() => {
                setSelectedId(b.name)
              }}
              onDeselect={() => setSelectedId(null)}
            />
          ))}
        </Canvas>
      </Map>
    </div>
  )
})

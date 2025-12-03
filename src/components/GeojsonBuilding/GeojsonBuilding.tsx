import { Layer, Source } from "react-map-gl/maplibre"
import buildingJson from '/buildings.geojson?url';

export default function GeojsonBuilding() {
  return (
    <Source type="geojson" data={buildingJson}>
      <Layer
        id="buildings-extrusion"
        type="fill-extrusion"
        filter={[
          "any",
          ["==", ["to-boolean", ["get", "is_ibm"]], false],
        ]}
        paint={{
          // Use feature property 'height' when available, otherwise default to 20
          "fill-extrusion-height": ["coalesce", ["get", "height"], 20],
          "fill-extrusion-base": ["coalesce", ["get", "min_height"], 0],
          "fill-extrusion-color": "#262A36",
          "fill-extrusion-opacity": 1,
        }}
      />
    </Source>
  )
}

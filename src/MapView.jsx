import { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import Drawer from './Drawer'
import Sidebar from './Sidebar'
import ChatPanel from './ChatPanel'

const PLACES = [
  {
    id: 1,
    name: 'Tour Eiffel',
    description: "Construite en 1889 par Gustave Eiffel pour l'Exposition universelle, la Tour Eiffel est le symbole de Paris et le monument payant le plus visité au monde avec près de 7 millions de visiteurs par an.",
    coordinates: [2.2945, 48.8584],
  },
  {
    id: 2,
    name: 'Musée du Louvre',
    description: "Le plus grand musée d'art du monde, installé dans un ancien palais royal. Il abrite plus de 35 000 œuvres exposées, dont la Joconde de Léonard de Vinci et la Vénus de Milo.",
    coordinates: [2.3364, 48.8606],
  },
  {
    id: 3,
    name: 'Notre-Dame de Paris',
    description: "Chef-d'œuvre de l'architecture gothique érigé au XIIe siècle. Après l'incendie d'avril 2019, la cathédrale a rouvert ses portes en décembre 2024 après cinq ans de restauration.",
    coordinates: [2.3499, 48.853],
  },
]

function MapView() {
  const mapContainer = useRef(null)
  const mapRef = useRef(null)
  const [selectedPlace, setSelectedPlace] = useState(null)

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return

    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [2.3522, 48.8566],
      zoom: 12,
    })

    mapRef.current.addControl(new maplibregl.NavigationControl(), 'top-left')

    PLACES.forEach(place => {
      const marker = new maplibregl.Marker({ color: '#aa3bff' })
        .setLngLat(place.coordinates)
        .addTo(mapRef.current)

      marker.getElement().addEventListener('click', () => {
        setSelectedPlace(place)
      })
    })

    return () => {
      mapRef.current.remove()
      mapRef.current = null
    }
  }, [])

  return (
    <>
      <div ref={mapContainer} style={{ width: '100vw', height: '100vh' }} />
      <Drawer place={selectedPlace} onClose={() => setSelectedPlace(null)} />
      <Sidebar />
      <ChatPanel />
    </>
  )
}

export default MapView

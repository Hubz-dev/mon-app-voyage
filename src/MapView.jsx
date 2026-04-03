import { useEffect, useRef, useState } from 'react'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import Drawer from './Drawer'
import Sidebar from './Sidebar'
import ChatPanel from './ChatPanel'
import ItineraireVolet from './ItineraireVolet'
import MapControls from './MapControls'
import Montgolfiere from './Montgolfiere'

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
  const savedView = useRef(null)
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [itineraireOpen, setItineraireOpen] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [bearing, setBearing] = useState(0)

  function handleEtapeSelect(etape) {
    const place = PLACES.find(p => p.name === etape.titre)
    if (!place) return
    setItineraireOpen(false)
    mapRef.current?.flyTo({ center: place.coordinates, zoom: 15, duration: 800 })
    setTimeout(() => setSelectedPlace(place), 400)
  }

  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return

    mapRef.current = new maplibregl.Map({
      container: mapContainer.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      center: [2.3522, 48.8566],
      zoom: 12,
    })

    mapRef.current.on('rotate', () => setBearing(mapRef.current.getBearing()))

    const RESTAURANT_MIN_ZOOM = 15.5
    const restaurantMarkers = []

    function updateRestaurantVisibility() {
      const visible = mapRef.current.getZoom() >= RESTAURANT_MIN_ZOOM
      restaurantMarkers.forEach(m => {
        m.getElement().style.display = visible ? '' : 'none'
      })
    }

    mapRef.current.on('zoom', updateRestaurantVisibility)

    mapRef.current.on('load', () => {
      const query = `
        [out:json][timeout:10];
        node["amenity"="restaurant"](around:500,48.8566,2.3522);
        out body;
      `
      fetch('https://overpass-api.de/api/interpreter', {
        method: 'POST',
        body: query,
      })
        .then(res => {
          if (!res.ok) throw new Error(`Overpass HTTP ${res.status}`)
          return res.json()
        })
        .then(data => {
          data.elements.forEach(el => {
            const t = el.tags || {}
            const name = t.name || 'Restaurant'

            const address = [t['addr:housenumber'], t['addr:street']]
              .filter(Boolean).join(' ')
            const phone = t.phone || t['contact:phone']
            const website = t.website || t['contact:website']
            const hours = t.opening_hours
            const cuisine = t.cuisine?.replace(/;/g, ', ')

            const rows = [
              address  && `<div class="pu-row"><span class="pu-icon">📍</span>${address}</div>`,
              cuisine  && `<div class="pu-row"><span class="pu-icon">🍽</span>${cuisine}</div>`,
              hours    && `<div class="pu-row"><span class="pu-icon">🕐</span>${hours}</div>`,
              phone    && `<div class="pu-row"><span class="pu-icon">📞</span><a href="tel:${phone}">${phone}</a></div>`,
              website  && `<div class="pu-row"><span class="pu-icon">🌐</span><a href="${website}" target="_blank" rel="noopener">Site web</a></div>`,
            ].filter(Boolean).join('')

            const popup = new maplibregl.Popup({ offset: 25, closeButton: false, maxWidth: '260px' })
              .setHTML(`<div class="pu-name">${name}</div>${rows}`)

            const marker = new maplibregl.Marker({ color: '#e67e22' })
              .setLngLat([el.lon, el.lat])
              .setPopup(popup)
              .addTo(mapRef.current)

            restaurantMarkers.push(marker)
          })
          updateRestaurantVisibility()
        })
        .catch(err => console.warn('Overpass indisponible :', err.message))
    })

    PLACES.forEach(place => {
      const marker = new maplibregl.Marker({ color: '#aa3bff' })
        .setLngLat(place.coordinates)
        .addTo(mapRef.current)

      marker.getElement().addEventListener('click', () => {
        const c = mapRef.current.getCenter()
        savedView.current = {
          center: [c.lng, c.lat],
          zoom: mapRef.current.getZoom(),
        }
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
      <Drawer place={selectedPlace} onClose={() => {
        setSelectedPlace(null)
        if (savedView.current) {
          mapRef.current?.flyTo({ ...savedView.current, duration: 600 })
          savedView.current = null
        }
      }} />
      <Sidebar />
      <ChatPanel isOpen={chatOpen} setIsOpen={setChatOpen} />
      <ItineraireVolet isOpen={itineraireOpen} setIsOpen={setItineraireOpen} onSelect={handleEtapeSelect} />
      <MapControls mapRef={mapRef} bearing={bearing} />
      <Montgolfiere chatOpen={chatOpen} setChatOpen={setChatOpen} drawerOpen={!!selectedPlace} />
    </>
  )
}

export default MapView

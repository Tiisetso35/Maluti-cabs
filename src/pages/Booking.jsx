import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

const DEFAULT_LOCATION = {
  lat: -29.3151,
  lng: 27.4869,
}

function distanceKm(a, b) {
  const toRad = (value) => (value * Math.PI) / 180
  const earthRadius = 6371

  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)

  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(dLng / 2) ** 2

  return (
    earthRadius *
    2 *
    Math.atan2(Math.sqrt(h), Math.sqrt(1 - h))
  )
}

function getDriverLocation(pickup) {
  return {
    lat: pickup.lat + 0.008,
    lng: pickup.lng + 0.011,
  }
}

function Booking() {
  const mapRef = useRef(null)
  const mapInstance = useRef(null)

  const pickupMarker = useRef(null)
  const destinationMarker = useRef(null)
  const driverMarker = useRef(null)
  const routeLine = useRef(null)

  const [location, setLocation] = useState(null)
  const [locationState, setLocationState] = useState('idle')

  const [destination, setDestination] = useState('')
  const [destinationLocation, setDestinationLocation] = useState(null)

  const [bookingState, setBookingState] = useState('idle')
  const [destinationError, setDestinationError] = useState('')

  const pickup = location || DEFAULT_LOCATION

  const driverLocation = getDriverLocation(pickup)

  const driverDistance = distanceKm(
    pickup,
    driverLocation,
  ).toFixed(1)

  const estimatedDistance = useMemo(() => {
    if (!destinationLocation) return null

    return distanceKm(
      pickup,
      destinationLocation,
    ).toFixed(1)
  }, [pickup, destinationLocation])

  /*
   * Create the interactive OpenStreetMap map.
   */
  useEffect(() => {
    if (!mapRef.current || !window.L || mapInstance.current) {
      return
    }

    const L = window.L

    const map = L.map(mapRef.current).setView(
      [DEFAULT_LOCATION.lat, DEFAULT_LOCATION.lng],
      13,
    )

    L.tileLayer(
      'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      },
    ).addTo(map)

    mapInstance.current = map

    return () => {
      map.remove()
      mapInstance.current = null
    }
  }, [])

  /*
   * Update the pickup marker whenever the user's
   * location changes.
   */
  useEffect(() => {
    const L = window.L
    const map = mapInstance.current

    if (!L || !map) return

    const pickupIcon = L.divIcon({
      className: 'leaflet-pickup-marker',
      html: `
        <span>●</span>
        <b>Pickup</b>
      `,
      iconSize: [70, 52],
      iconAnchor: [35, 48],
    })

    if (!pickupMarker.current) {
      pickupMarker.current = L.marker(
        [pickup.lat, pickup.lng],
        { icon: pickupIcon },
      ).addTo(map)
    } else {
      pickupMarker.current.setLatLng([
        pickup.lat,
        pickup.lng,
      ])
    }

    /*
     * Show the nearby driver after ride confirmation.
     * This is currently a demo position.
     */
    if (bookingState === 'confirmed') {
      const driverIcon = L.divIcon({
        className: 'leaflet-driver-marker',
        html: `
          <span>🚕</span>
          <b>Driver</b>
        `,
        iconSize: [70, 55],
        iconAnchor: [35, 28],
      })

      if (!driverMarker.current) {
        driverMarker.current = L.marker(
          [
            driverLocation.lat,
            driverLocation.lng,
          ],
          { icon: driverIcon },
        ).addTo(map)
      } else {
        driverMarker.current.setLatLng([
          driverLocation.lat,
          driverLocation.lng,
        ])
      }
    }

    map.setView(
      [pickup.lat, pickup.lng],
      location ? 15 : 13,
    )
  }, [
    pickup,
    location,
    bookingState,
    driverLocation.lat,
    driverLocation.lng,
  ])

  /*
   * Draw the destination marker and route line.
   */
  useEffect(() => {
    const L = window.L
    const map = mapInstance.current

    if (!L || !map) return

    if (destinationMarker.current) {
      map.removeLayer(destinationMarker.current)
      destinationMarker.current = null
    }

    if (routeLine.current) {
      map.removeLayer(routeLine.current)
      routeLine.current = null
    }

    if (!destinationLocation) return

    const destinationIcon = L.divIcon({
      className: 'leaflet-destination-marker',
      html: `
        <span>◆</span>
        <b>Destination</b>
      `,
      iconSize: [90, 52],
      iconAnchor: [45, 45],
    })

    destinationMarker.current = L.marker(
      [
        destinationLocation.lat,
        destinationLocation.lng,
      ],
      {
        icon: destinationIcon,
      },
    ).addTo(map)

    routeLine.current = L.polyline(
      [
        [pickup.lat, pickup.lng],
        [
          destinationLocation.lat,
          destinationLocation.lng,
        ],
      ],
      {
        className: 'booking-route-line',
        dashArray: '10 10',
      },
    ).addTo(map)

    map.fitBounds(
      [
        [pickup.lat, pickup.lng],
        [
          destinationLocation.lat,
          destinationLocation.lng,
        ],
      ],
      {
        padding: [55, 55],
      },
    )
  }, [
    destinationLocation,
    pickup.lat,
    pickup.lng,
  ])

  /*
   * Ask the browser for the user's location.
   */
  const requestLocation = () => {
    if (!navigator.geolocation) {
      setLocationState('unsupported')
      return
    }

    setLocationState('loading')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })

        setLocationState('success')
      },
      () => {
        setLocationState('denied')
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    )
  }

  /*
   * Convert the destination text into coordinates.
   */
  const findDestination = async (event) => {
    event.preventDefault()

    const query = destination.trim()

    if (!query) {
      setDestinationError(
        'Enter a destination before continuing.',
      )
      return
    }

    setDestinationError('')
    setBookingState('searching')

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=ls&q=${encodeURIComponent(
          query,
        )}`,
        {
          headers: {
            Accept: 'application/json',
          },
        },
      )

      if (!response.ok) {
        throw new Error('Destination lookup failed')
      }

      const results = await response.json()

      if (!results.length) {
        setDestinationError(
          'We could not find that destination. Try a place in Lesotho.',
        )

        setBookingState('idle')
        return
      }

      setDestinationLocation({
        lat: Number(results[0].lat),
        lng: Number(results[0].lon),
        label: results[0].display_name,
      })

      setBookingState('ready')
    } catch {
      setDestinationError(
        'Destination search is unavailable right now. Check your internet connection and try again.',
      )

      setBookingState('idle')
    }
  }

  const confirmRide = () => {
    if (!destinationLocation) return

    setBookingState('confirmed')
  }

  return (
    <>
      <Header />

      <main className="booking-page">

        <section className="booking-hero">
          <div className="container booking-hero__content">

            <div>
              <p className="eyebrow">
                Maloti Cabs · Ride booking
              </p>

              <h1>Your ride starts here.</h1>

              <p>
                Allow location access to pin your pickup
                point, then enter where you want to go.
              </p>
            </div>

            <div className="booking-hero__badge">
              <span className="status-dot" />

              Local dispatch

              <strong>24/7</strong>
            </div>

          </div>
        </section>

        <section className="booking-wrap">

          <div className="container booking-grid">

            <div className="booking-map-card">

              <div className="map-toolbar">

                <div>
                  <span className="map-label">
                    LIVE MAP
                  </span>

                  <strong>
                    {location
                      ? 'Your pickup is pinned'
                      : 'Maseru pickup area'}
                  </strong>
                </div>

                <button
                  className="location-button"
                  type="button"
                  onClick={requestLocation}
                >
                  {locationState === 'loading'
                    ? 'Finding you…'
                    : 'Use my location'}
                </button>

              </div>

              <div
                ref={mapRef}
                className="map-shell"
                aria-label="Interactive ride map"
              />

              {locationState === 'denied' && (
                <p className="location-message error-text">
                  Location access was denied. Enable
                  location permission in your browser,
                  then try again.
                </p>
              )}

              {locationState === 'unsupported' && (
                <p className="location-message error-text">
                  Your browser does not support location
                  services.
                </p>
              )}

              {locationState === 'success' && (
                <p className="location-message success-text">
                  Your current location is pinned as the
                  pickup point.
                </p>
              )}

            </div>

            <aside className="booking-card">

              <div className="booking-card__heading">

                <p className="eyebrow">
                  Book a ride
                </p>

                <h2>
                  Where are you going?
                </h2>

                <p>
                  We will use your current location as
                  pickup when permission is available.
                </p>

              </div>

              <div className="pickup-summary">

                <span className="route-icon pickup-icon">
                  ●
                </span>

                <div>
                  <small>Pickup</small>

                  <strong>
                    {location
                      ? 'Your current location'
                      : 'Maseru, Lesotho'}
                  </strong>
                </div>

                <span className="route-status">
                  {location ? 'Pinned' : 'Default'}
                </span>

              </div>

              <form
                onSubmit={findDestination}
                className="booking-form"
              >

                <label htmlFor="destination">
                  Destination
                </label>

                <div className="destination-input">

                  <span>⌖</span>

                  <input
                    id="destination"
                    value={destination}
                    onChange={(event) =>
                      setDestination(event.target.value)
                    }
                    placeholder="e.g. Maseru Mall, Airport, Roma"
                    autoComplete="off"
                  />

                </div>

                {destinationError && (
                  <p className="field__error">
                    {destinationError}
                  </p>
                )}

                <button
                  className="btn btn-primary booking-search-button"
                  type="submit"
                >
                  {bookingState === 'searching'
                    ? 'Finding destination…'
                    : 'Find destination'}
                </button>

              </form>

              {destinationLocation && (

                <div className="ride-summary">

                  <div className="ride-summary__row">

                    <span>
                      Destination
                    </span>

                    <strong>
                      {destinationLocation.label
                        .split(',')
                        .slice(0, 2)
                        .join(',')}
                    </strong>

                  </div>

                  <div className="ride-summary__stats">

                    <div>
                      <small>
                        Estimated distance
                      </small>

                      <strong>
                        {estimatedDistance} km
                      </strong>
                    </div>

                    <div>
                      <small>
                        Ride status
                      </small>

                      <strong>
                        {bookingState === 'confirmed'
                          ? 'Driver assigned'
                          : 'Ready'}
                      </strong>
                    </div>

                  </div>

                  {bookingState === 'confirmed' ? (

                    <div
                      className="dispatch-confirmation"
                      role="status"
                    >

                      <strong>
                        Ride request confirmed.
                      </strong>

                      Your nearby driver is approximately{' '}
                      {driverDistance} km away on this demo
                      map.

                      <Link
                        to="/contact"
                        className="dispatch-link"
                      >
                        Message the dispatcher
                      </Link>

                    </div>

                  ) : (

                    <button
                      className="btn btn-dark booking-confirm-button"
                      type="button"
                      onClick={confirmRide}
                    >
                      Confirm ride request
                    </button>

                  )}

                </div>

              )}

              <div className="booking-help">

                <span>
                  Need help with your pickup?
                </span>

                <Link to="/contact">
                  Message dispatch
                </Link>

              </div>

            </aside>

          </div>

        </section>

      </main>

      <Footer />
    </>
  )
}

export default Booking
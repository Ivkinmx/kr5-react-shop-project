import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';

const LOCATIONS = [
  {
    id: 'pickup',
    title: 'Пункт выдачи и шоурум',
    address: 'ул. Примерная, д. 12',
    hours: 'Пн–Сб: 10:00–20:00, Вс: выходной',
    note: 'Бронь товара хранится 3 дня, можно проверить периферию перед оплатой.',
    coords: [55.7558, 37.6173],
  },
  {
    id: 'service',
    title: 'Сервисный центр и подбор комплектующих',
    address: 'пр-т Технологический, д. 24',
    hours: 'Пн–Пт: 10:00–19:00',
    note: 'Диагностика, гарантийное обслуживание и консультации по сборкам.',
    coords: [55.7615, 37.632],
  },
];

const DARK_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const LIGHT_TILES = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

function ShopMap({ theme = 'dark' }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const tileLayerRef = useRef(null);

  const [selectedId, setSelectedId] = useState(LOCATIONS[0].id);
  const [mapError, setMapError] = useState(false);

  const activePoint =
    LOCATIONS.find((point) => point.id === selectedId) || LOCATIONS[0];

  // Инициализация карты один раз
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    try {
      const map = L.map(mapContainerRef.current, {
        center: activePoint.coords,
        zoom: 14,
        scrollWheelZoom: false,
      });

      const tileUrl = theme === 'light' ? LIGHT_TILES : DARK_TILES;
      const layer = L.tileLayer(tileUrl, {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 19,
      });

      layer.on('tileerror', () => {
        setMapError(true);
      });

      layer.addTo(map);

      const marker = L.circleMarker(activePoint.coords, {
        radius: 9,
        color: '#ffffff',
        weight: 2,
        fillColor: '#6366f1',
        fillOpacity: 1,
      }).addTo(map);

      marker.bindPopup(`<strong>${activePoint.title}</strong><br/>${activePoint.address}`);

      mapInstanceRef.current = map;
      tileLayerRef.current = layer;
      markerRef.current = marker;
    } catch {
      setMapError(true);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerRef.current = null;
        tileLayerRef.current = null;
      }
    };
  }, []);

  // Переключение точки на карте
  useEffect(() => {
    const map = mapInstanceRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;

    map.setView(activePoint.coords, 14, { animate: true });
    marker.setLatLng(activePoint.coords);
    marker.bindPopup(
      `<strong>${activePoint.title}</strong><br/>${activePoint.address}`
    );
  }, [activePoint]);

  // Синхронизация подложки карты со светлой / тёмной темой
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const nextUrl = theme === 'light' ? LIGHT_TILES : DARK_TILES;
    const nextLayer = L.tileLayer(nextUrl, {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    });

    nextLayer.on('tileerror', () => {
      setMapError(true);
    });

    nextLayer.addTo(map);
    tileLayerRef.current = nextLayer;
  }, [theme]);

  const [lat, lng] = activePoint.coords;
  const yandexUrl = `https://yandex.ru/maps/?pt=${lng},${lat}&z=15&l=map`;
  const osmUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`;

  return (
    <div className="shop-map-wrapper">
      <div className="shop-map-toolbar">
        <div className="shop-map-points" role="tablist" aria-label="Точки на карте">
          {LOCATIONS.map((point) => (
            <button
              key={point.id}
              type="button"
              role="tab"
              aria-selected={point.id === activePoint.id}
              className={`shop-map-point-btn ${
                point.id === activePoint.id ? 'shop-map-point-btn--active' : ''
              }`}
              onClick={() => setSelectedId(point.id)}
            >
              {point.title}
            </button>
          ))}
        </div>

        <div className="shop-map-external">
          <a
            href={yandexUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button--secondary"
          >
            Открыть в Яндекс Картах
          </a>
          <a
            href={osmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button button--secondary"
          >
            OpenStreetMap
          </a>
        </div>
      </div>

      <div className="shop-map-stage">
        <div
          ref={mapContainerRef}
          className="shop-map-canvas"
          id="shop-map-container"
          aria-label="Интерактивная карта пункта выдачи"
        />

        {mapError && (
          <div className="shop-map-fallback">
            <strong>{activePoint.title}</strong>
            <p>{activePoint.address}</p>
            <p>{activePoint.hours}</p>
          </div>
        )}
      </div>

      <div className="shop-map-details">
        <div>
          <strong>{activePoint.address}</strong>
          <p className="shop-map-hours">{activePoint.hours}</p>
        </div>
        <p className="shop-map-note">{activePoint.note}</p>
      </div>
    </div>
  );
}

export default ShopMap;
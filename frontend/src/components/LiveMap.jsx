import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const createPinIcon = (bg, label) =>
  L.divIcon({
    className: "gronest-map-pin",
    html: `<div style="display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:9999px;background:${bg};color:#fff;font-size:16px;font-weight:700;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.28);">${label}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });

const CUSTOMER_ICON = createPinIcon("#16A34A", "🏠");
const DELIVERY_ICON = createPinIcon("#0F172A", "🛵");
const EXTRA_ICON = createPinIcon("#0284C7", "🛵");

const LiveMap = ({
  customerLocation,
  deliveryLocation,
  extraMarkers = [],
  draggableCustomerPin = false,
  onPinMove,
  showRoute = false,
  onRouteInfo,
  heightClass = "h-64 sm:h-80",
}) => {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const customerMarkerRef = useRef(null);
  const deliveryMarkerRef = useRef(null);
  const routeLayerRef = useRef(null);
  const extraLayerRef = useRef(null);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const initialCenter = customerLocation?.latitude
      ? [customerLocation.latitude, customerLocation.longitude]
      : deliveryLocation?.latitude
      ? [deliveryLocation.latitude, deliveryLocation.longitude]
      : [20.5937, 78.9629];

    const map = L.map(containerRef.current, {
      center: initialCenter,
      zoom: customerLocation?.latitude || deliveryLocation?.latitude ? 15 : 5,
      zoomControl: true,
    });

    const tileUrl =
      import.meta.env.VITE_MAP_TILE_URL ||
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

    L.tileLayer(tileUrl, {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    routeLayerRef.current = L.layerGroup().addTo(map);
    extraLayerRef.current = L.layerGroup().addTo(map);

    if (draggableCustomerPin && onPinMove) {
      map.on("click", (e) => {
        onPinMove(e.latlng.lat, e.latlng.lng);
      });
    }

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      customerMarkerRef.current = null;
      deliveryMarkerRef.current = null;
    };
  }, []);

  // Update Customer Marker
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (
      customerLocation &&
      typeof customerLocation.latitude === "number" &&
      typeof customerLocation.longitude === "number"
    ) {
      const pos = [customerLocation.latitude, customerLocation.longitude];
      if (!customerMarkerRef.current) {
        const marker = L.marker(pos, {
          icon: CUSTOMER_ICON,
          draggable: draggableCustomerPin,
        }).addTo(map);

        if (customerLocation.label) {
          marker.bindPopup(customerLocation.label);
        }
        if (draggableCustomerPin && onPinMove) {
          marker.on("dragend", (e) => {
            const latlng = e.target.getLatLng();
            onPinMove(latlng.lat, latlng.lng);
          });
        }
        customerMarkerRef.current = marker;
      } else {
        customerMarkerRef.current.setLatLng(pos);
      }

      if (!deliveryLocation?.latitude && extraMarkers.length === 0) {
        map.setView(pos, Math.max(map.getZoom(), 15), { animate: true });
      }
    }
  }, [customerLocation, draggableCustomerPin]);

  // Update Delivery Boy Marker
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (
      deliveryLocation &&
      typeof deliveryLocation.latitude === "number" &&
      typeof deliveryLocation.longitude === "number"
    ) {
      const pos = [deliveryLocation.latitude, deliveryLocation.longitude];
      if (!deliveryMarkerRef.current) {
        const marker = L.marker(pos, { icon: DELIVERY_ICON }).addTo(map);
        if (deliveryLocation.label) {
          marker.bindPopup(deliveryLocation.label);
        }
        deliveryMarkerRef.current = marker;
      } else {
        deliveryMarkerRef.current.setLatLng(pos);
      }
    } else if (deliveryMarkerRef.current) {
      deliveryMarkerRef.current.remove();
      deliveryMarkerRef.current = null;
    }
  }, [deliveryLocation]);

  // Render Extra Markers (Admin live fleet map)
  useEffect(() => {
    const map = mapRef.current;
    const layer = extraLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    const bounds = [];
    extraMarkers.forEach((m) => {
      if (typeof m.latitude === "number" && typeof m.longitude === "number") {
        L.marker([m.latitude, m.longitude], { icon: EXTRA_ICON })
          .bindPopup(m.label || "Active Delivery")
          .addTo(layer);
        bounds.push([m.latitude, m.longitude]);
      }
    });
    if (bounds.length > 0) {
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
    }
  }, [extraMarkers]);

  // Route visualization & fitBounds between Customer and Delivery Boy
  useEffect(() => {
    const map = mapRef.current;
    const routeLayer = routeLayerRef.current;
    if (!map || !routeLayer) return;

    routeLayer.clearLayers();

    const hasCust =
      typeof customerLocation?.latitude === "number" &&
      typeof customerLocation?.longitude === "number";
    const hasDel =
      typeof deliveryLocation?.latitude === "number" &&
      typeof deliveryLocation?.longitude === "number";

    if (!hasCust || !hasDel) return;

    const custPos = [customerLocation.latitude, customerLocation.longitude];
    const delPos = [deliveryLocation.latitude, deliveryLocation.longitude];

    map.fitBounds([custPos, delPos], { padding: [48, 48], maxZoom: 16 });

    if (!showRoute) return;

    let cancelled = false;
    const fetchRoute = async () => {
      try {
        const url = `https://router.project-osrm.org/route/v1/driving/${delPos[1]},${delPos[0]};${custPos[1]},${custPos[0]}?overview=full&geometries=geojson`;
        const res = await fetch(url);
        const data = await res.json();
        if (cancelled) return;

        if (data.routes && data.routes.length > 0) {
          const route = data.routes[0];
          const coords = route.geometry.coordinates.map(([lng, lat]) => [
            lat,
            lng,
          ]);
          L.polyline(coords, {
            color: "#16A34A",
            weight: 5,
            opacity: 0.85,
          }).addTo(routeLayer);

          if (onRouteInfo) {
            onRouteInfo({
              distanceKm: Number((route.distance / 1000).toFixed(2)),
              durationMin: Math.max(1, Math.round(route.duration / 60)),
            });
          }
          return;
        }
      } catch {
        // Fallback to straight dashed line if OSRM is unreachable
      }

      if (!cancelled) {
        L.polyline([delPos, custPos], {
          color: "#16A34A",
          weight: 4,
          dashArray: "8 8",
        }).addTo(routeLayer);
      }
    };

    fetchRoute();
    return () => {
      cancelled = true;
    };
  }, [
    customerLocation?.latitude,
    customerLocation?.longitude,
    deliveryLocation?.latitude,
    deliveryLocation?.longitude,
    showRoute,
  ]);

  return (
    <div
      ref={containerRef}
      className={`w-full ${heightClass} rounded-2xl overflow-hidden border border-slate-200 z-0`}
    />
  );
};

export default LiveMap;

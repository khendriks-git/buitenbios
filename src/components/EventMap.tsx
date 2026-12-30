import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface EventMapProps {
    latitude: number;
    longitude: number;
    title: string;
}

const createPinIcon = () =>
    L.divIcon({
        className: 'custom-map-pin',
        html: `<div class="map-pin-dot"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
        popupAnchor: [0, -12]
    });

export const EventMap: React.FC<EventMapProps> = ({ latitude, longitude, title }) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<L.Map | null>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        if (mapRef.current) {
            mapRef.current.remove();
            mapRef.current = null;
        }

        const map = L.map(containerRef.current, {
            scrollWheelZoom: false
        }).setView([latitude, longitude], 15);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap'
        }).addTo(map);

        L.marker([latitude, longitude], { icon: createPinIcon() })
            .addTo(map)
            .bindPopup(`<strong>${title}</strong>`)
            .openPopup();

        mapRef.current = map;

        // Ensure correct sizing inside animated modal
        const timer = window.setTimeout(() => {
            map.invalidateSize();
        }, 120);

        return () => {
            window.clearTimeout(timer);
            map.remove();
            mapRef.current = null;
        };
    }, [latitude, longitude, title]);

    return <div ref={containerRef} className="event-detail-map" aria-label={`Kaart van ${title}`} />;
};

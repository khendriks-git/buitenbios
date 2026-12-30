import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Event } from '../types';

interface AllEventsMapProps {
    events: Event[];
    preferredYear: number | 'all';
    onSelectEvent: (eventId: string) => void;
}

const createPinIcon = (isFree: boolean) =>
    L.divIcon({
        className: 'custom-map-pin',
        html: `<div class="map-pin-dot ${isFree ? 'free' : ''}"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
        popupAnchor: [0, -12]
    });

export const AllEventsMap: React.FC<AllEventsMapProps> = ({
    events,
    preferredYear,
    onSelectEvent
}) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const mapRef = useRef<L.Map | null>(null);
    const onSelectRef = useRef(onSelectEvent);
    onSelectRef.current = onSelectEvent;

    useEffect(() => {
        if (!containerRef.current) return;

        const map = L.map(containerRef.current).setView([52.3676, 4.9041], 12);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap'
        }).addTo(map);

        mapRef.current = map;

        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, []);

    useEffect(() => {
        const map = mapRef.current;
        if (!map) return;

        const layerGroup = L.layerGroup().addTo(map);
        const bounds: L.LatLngExpression[] = [];

        events.forEach((event) => {
            const year =
                preferredYear !== 'all' && event.availableYears.includes(preferredYear)
                    ? preferredYear
                    : event.availableYears[0] || 2026;
            const edition = event.editions[year] || Object.values(event.editions)[0];
            const isFree = edition?.price === 'free';

            const popupEl = document.createElement('div');
            popupEl.className = 'map-popup-card';

            const titleEl = document.createElement('strong');
            titleEl.textContent = event.title;
            popupEl.appendChild(titleEl);

            const metaEl = document.createElement('div');
            metaEl.className = 'map-popup-meta';
            metaEl.textContent = `${event.district} • ${edition?.ticketPrice || 'Gratis'}`;
            popupEl.appendChild(metaEl);

            const btnEl = document.createElement('button');
            btnEl.className = 'map-popup-btn';
            btnEl.textContent = 'Bekijk programma →';
            btnEl.addEventListener('click', () => onSelectRef.current(event.id));
            popupEl.appendChild(btnEl);

            const latlng: L.LatLngExpression = [event.coords.latitude, event.coords.longitude];
            bounds.push(latlng);

            L.marker(latlng, { icon: createPinIcon(isFree) })
                .addTo(layerGroup)
                .bindPopup(popupEl);
        });

        if (bounds.length > 0) {
            map.fitBounds(L.latLngBounds(bounds), { padding: [40, 40], maxZoom: 14 });
        }

        const timer = window.setTimeout(() => map.invalidateSize(), 100);

        return () => {
            window.clearTimeout(timer);
            layerGroup.remove();
        };
    }, [events, preferredYear]);

    return (
        <div className="all-events-map-wrapper">
            <div ref={containerRef} className="all-events-map" aria-label="Interactieve kaart met alle buitenbioscoop locaties" />
            <div className="map-legend">
                <span className="map-legend-item">
                    <span className="legend-dot paid" /> Betaald
                </span>
                <span className="map-legend-item">
                    <span className="legend-dot free" /> Gratis / Donatie
                </span>
            </div>
        </div>
    );
};

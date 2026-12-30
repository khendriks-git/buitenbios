import React from 'react';
import { MapPin, Calendar, ArrowRight, History } from 'lucide-react';
import { Event } from '../types';

interface EventCardProps {
    event: Event;
    preferredYear: number | 'all';
    onSelect: (eventId: string) => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, preferredYear, onSelect }) => {
    // Determine which edition data to preview on card
    let displayYear = 2026;
    if (preferredYear !== 'all' && event.availableYears.includes(preferredYear as number)) {
        displayYear = preferredYear as number;
    } else if (!event.editions[2026] && event.availableYears.length > 0) {
        displayYear = event.availableYears[0];
    }

    const edition = event.editions[displayYear] || Object.values(event.editions)[0];
    const isFree = edition?.price === 'free';

    return (
        <div className="event-card" onClick={() => onSelect(event.id)}>
            <div className="card-image-wrapper">
                <img
                    src={edition?.imageUrl || event.imageUrl}
                    alt={event.title}
                    loading="lazy"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src =
                            'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&auto=format&fit=crop&q=80';
                    }}
                />
                <div className="card-badges">
                    <span className="badge badge-district">{event.district}</span>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <span className="badge badge-year">{displayYear}</span>
                        <span className={`badge ${isFree ? 'badge-price-free' : 'badge-price-paid'}`}>
                            {isFree ? 'Gratis' : edition?.ticketPrice || 'Betaald'}
                        </span>
                    </div>
                </div>
            </div>

            <div className="card-body">
                <h3 className="card-title">{event.title}</h3>

                <div className="card-meta">
                    <div className="card-meta-item">
                        <Calendar size={15} className="meta-item-icon" />
                        <span>{edition?.period || 'Binnenkort bekend'}</span>
                    </div>
                    <div className="card-meta-item">
                        <MapPin size={15} className="meta-item-icon" />
                        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {event.location}
                        </span>
                    </div>
                </div>

                <p className="card-description">{event.description}</p>

                <div className="card-footer">
                    <div className="card-edition-count">
                        <History size={14} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
                        {event.availableYears.length} {event.availableYears.length === 1 ? 'editie' : 'edities'} ({event.availableYears.join(', ')})
                    </div>
                    <button className="btn-details">
                        <span>Details</span>
                        <ArrowRight size={15} />
                    </button>
                </div>
            </div>
        </div>
    );
};

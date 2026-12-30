import React from 'react';
import { Event } from '../types';
import { EventCard } from './EventCard';
import { Film } from 'lucide-react';

interface EventGridProps {
    events: Event[];
    preferredYear: number | 'all';
    onSelectEvent: (eventId: string) => void;
}

export const EventGrid: React.FC<EventGridProps> = ({ events, preferredYear, onSelectEvent }) => {
    if (events.length === 0) {
        return (
            <div
                style={{
                    textAlign: 'center',
                    padding: '4rem 2rem',
                    background: 'var(--surface-color)',
                    borderRadius: 'var(--radius-lg)',
                    border: '1px solid var(--surface-border)',
                    margin: '3rem 0'
                }}
            >
                <Film size={48} style={{ color: 'var(--text-dim)', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>Geen evenementen gevonden</h3>
                <p style={{ color: 'var(--text-muted)' }}>Probeer de zoekopdracht of filters aan te passen.</p>
            </div>
        );
    }

    return (
        <div className="events-grid">
            {events.map((event) => (
                <EventCard
                    key={event.id}
                    event={event}
                    preferredYear={preferredYear}
                    onSelect={onSelectEvent}
                />
            ))}
        </div>
    );
};

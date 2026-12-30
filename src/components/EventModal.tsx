import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
    X,
    Calendar,
    MapPin,
    Ticket,
    ExternalLink,
    Clock,
    Globe,
    Film,
    Sparkles,
    Info,
    Tv,
    History,
    Star
} from 'lucide-react';
import { Event, AffiliateService } from '../types';
import { getImdbRating } from '../data/imdbRatings';
import { WeatherWidget } from './WeatherWidget';

const EventMap = lazy(() =>
    import('./EventMap').then((mod) => ({ default: mod.EventMap }))
);

interface EventModalProps {
    event: Event | null;
    initialYear?: number;
    affiliateServices: AffiliateService[];
    onClose: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({
    event,
    initialYear = 2026,
    affiliateServices,
    onClose
}) => {
    // Default active year selection inside modal (hooks must run before any early return)
    const [activeYear, setActiveYear] = useState<number>(() => {
        if (!event) return initialYear;
        if (event.availableYears.includes(initialYear)) return initialYear;
        return event.availableYears[0] || 2026;
    });

    const [activeLightboxImg, setActiveLightboxImg] = useState<string | null>(null);

    // Sync active year if event changes
    useEffect(() => {
        if (!event) return;
        if (event.availableYears.includes(initialYear)) {
            setActiveYear(initialYear);
        } else if (event.availableYears.length > 0) {
            setActiveYear(event.availableYears[0]);
        }
    }, [event, initialYear]);

    // Close modal/lightbox with Escape key
    useEffect(() => {
        if (!event) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                if (activeLightboxImg) {
                    setActiveLightboxImg(null);
                } else {
                    onClose();
                }
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [event, activeLightboxImg, onClose]);

    if (!event) return null;

    const activeEdition = event.editions[activeYear] || Object.values(event.editions)[0];
    const defaultAffiliate = affiliateServices[0] || null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={onClose} aria-label="Sluiten">
                    <X size={20} />
                </button>

                <div className="modal-hero">
                    <img
                        src={activeEdition?.imageUrl || event.imageUrl}
                        alt={event.title}
                        onError={(e) => {
                            (e.target as HTMLImageElement).src =
                                'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&auto=format&fit=crop&q=80';
                        }}
                    />
                    <div className="modal-hero-overlay"></div>
                </div>

                <div className="modal-content-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>{event.title}</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{event.district} • Amsterdam</p>
                        </div>

                        {activeEdition?.ticketLink ? (
                            <a
                                href={activeEdition.ticketLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-details"
                                style={{ padding: '0.75rem 1.5rem', fontSize: '0.95rem' }}
                            >
                                <Ticket size={18} />
                                <span>Tickets Kopen ({activeEdition.ticketPrice})</span>
                                <ExternalLink size={15} />
                            </a>
                        ) : (
                            <div className="badge badge-price-free" style={{ fontSize: '0.9rem', padding: '0.6rem 1.2rem' }}>
                                {activeEdition?.ticketPrice || 'Gratis Toegang'}
                            </div>
                        )}
                    </div>

                    {/* EDITION SWITCHER TAB BAR */}
                    <div className="edition-tabs-container">
                        <div className="edition-label">
                            <History size={16} className="meta-item-icon" />
                            <span>Kies Editie:</span>
                        </div>

                        <div className="edition-tabs">
                            {event.availableYears.map((year) => (
                                <button
                                    key={year}
                                    className={`tab-btn ${activeYear === year ? 'active' : ''}`}
                                    onClick={() => setActiveYear(year)}
                                >
                                    {year} {year === 2026 && <Sparkles size={13} style={{ display: 'inline', marginLeft: 3 }} />}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* METADATA BAR */}
                    <div className="modal-meta-grid">
                        <div className="meta-item">
                            <Calendar className="meta-item-icon" size={18} />
                            <div>
                                <strong>Periode ({activeYear}):</strong>
                                <div>{activeEdition?.period}</div>
                            </div>
                        </div>

                        <div className="meta-item">
                            <Clock className="meta-item-icon" size={18} />
                            <div>
                                <strong>Aanvangstijd:</strong>
                                <div>{activeEdition?.startTime || '21:00'}</div>
                            </div>
                        </div>

                        <div className="meta-item">
                            <MapPin className="meta-item-icon" size={18} />
                            <div>
                                <strong>Locatie:</strong>
                                <div>
                                    <a
                                        href={event.gmaps}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ color: 'var(--accent-cyan)', textDecoration: 'underline' }}
                                    >
                                        {event.location}
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="meta-item">
                            <Globe className="meta-item-icon" size={18} />
                            <div>
                                <strong>Taal / Ondertitels:</strong>
                                <div>
                                    {activeEdition?.languageDetails?.spoken} (Ondertitel: {activeEdition?.languageDetails?.subtitles})
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* LIVE WEATHER FORECAST WIDGET */}
                    <WeatherWidget
                        latitude={event.coords.latitude}
                        longitude={event.coords.longitude}
                    />

                    <p style={{ color: 'var(--text-main)', lineHeight: '1.7', marginBottom: '2rem' }}>
                        {activeEdition?.description || event.description}
                    </p>

                    {/* PROGRAMME LISTING FOR SELECTED EDITION */}
                    <div className="program-section">
                        <h3 className="section-heading">
                            <Film size={22} />
                            <span>Filmprogramma Editie {activeYear}</span>
                        </h3>

                        <div className="program-list">
                            {activeEdition?.program?.map((item, idx) => {
                                const rating = getImdbRating(item.imdb, item.imdbRating);
                                return (
                                <div key={idx} className="program-card">
                                    <div className="program-date">{item.date}</div>

                                    <div className="program-info">
                                        <div className="program-title">{item.title}</div>
                                        {item.details && (
                                            <div className="program-meta">
                                                <span>{item.details.year}</span> • <span>{item.details.genres?.join(', ')}</span> • <span>{item.details.duration} min</span> • <span>{item.details.country}</span>
                                            </div>
                                        )}
                                        {item.description && (
                                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                                                {item.description}
                                            </p>
                                        )}
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {item.imdb ? (
                                            <a
                                                href={`https://www.imdb.com/title/${item.imdb}/`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="imdb-badge"
                                                title={rating !== null ? `IMDb score: ${rating.toFixed(1)} / 10` : 'Bekijk op IMDb'}
                                            >
                                                <Star size={12} fill="#000" strokeWidth={2} />
                                                <span>{rating !== null ? rating.toFixed(1) : 'IMDb'}</span>
                                                <span className="imdb-badge-label">IMDb</span>
                                            </a>
                                        ) : rating !== null ? (
                                            <span className="imdb-badge" title={`IMDb score: ${rating.toFixed(1)} / 10`}>
                                                <Star size={12} fill="#000" strokeWidth={2} />
                                                <span>{rating.toFixed(1)}</span>
                                                <span className="imdb-badge-label">IMDb</span>
                                            </span>
                                        ) : null}

                                        {(item.streamUrl || defaultAffiliate) && (
                                            <a
                                                href={item.streamUrl || defaultAffiliate?.affiliateUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="tab-btn"
                                                style={{ padding: '0.35rem 0.75rem', fontSize: '0.78rem' }}
                                                title={`Kijk op ${item.streamLabel || defaultAffiliate?.name}`}
                                            >
                                                <Tv size={14} style={{ display: 'inline', marginRight: 4 }} />
                                                {item.streamLabel || defaultAffiliate?.name || 'Stream'}
                                            </a>
                                        )}
                                    </div>
                                </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* EXTRAS */}
                    {activeEdition?.extras && activeEdition.extras.length > 0 && (
                        <div style={{ marginTop: '2rem' }}>
                            <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--primary-accent)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <Info size={18} />
                                Handige Informatie & Tips
                            </h4>
                            <ul style={{ paddingLeft: '1.2rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                {activeEdition.extras.map((tip, i) => (
                                    <li key={i} style={{ marginBottom: '0.4rem' }}>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* LOCATION MAP */}
                    <div style={{ marginTop: '2rem' }}>
                        <h4 style={{ fontSize: '1.1rem', marginBottom: '0.85rem', color: 'var(--primary-accent)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <MapPin size={18} />
                            Locatie op de kaart
                        </h4>
                        <Suspense fallback={<div className="map-loading-fallback">Kaart laden...</div>}>
                            <EventMap
                                latitude={event.coords.latitude}
                                longitude={event.coords.longitude}
                                title={event.title}
                            />
                        </Suspense>
                    </div>

                    {/* GALLERY */}
                    {event.imageGallery && event.imageGallery.length > 0 && (
                        <div style={{ marginTop: '2.5rem' }}>
                            <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Foto Impressie & Sfeer</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '0.85rem' }}>
                                {event.imageGallery.map((url, i) => (
                                    <img
                                        key={i}
                                        src={url}
                                        alt={`Sfeerfoto ${i + 1}`}
                                        style={{
                                            width: '100%',
                                            height: '110px',
                                            objectFit: 'cover',
                                            borderRadius: 'var(--radius-md)',
                                            cursor: 'pointer',
                                            border: '1px solid var(--surface-border)'
                                        }}
                                        onClick={() => setActiveLightboxImg(url)}
                                        onError={(e) => {
                                            (e.target as HTMLElement).style.display = 'none';
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* LIGHTBOX OVERLAY */}
            {activeLightboxImg && (
                <div
                    className="modal-overlay"
                    style={{ zIndex: 1100 }}
                    onClick={() => setActiveLightboxImg(null)}
                >
                    <div style={{ position: 'relative', maxWidth: '90vw', maxHeight: '90vh' }}>
                        <img
                            src={activeLightboxImg}
                            alt="Vergrote afbeelding"
                            style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 'var(--radius-md)' }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

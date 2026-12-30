import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { LayoutGrid, Map as MapIcon } from 'lucide-react';
import { Event, AffiliateService, FilterState } from './types';
import { initialEvents, initialAffiliateServices } from './data/eventsData';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { EventGrid } from './components/EventGrid';
import { EventModal } from './components/EventModal';
import { AffiliateSection } from './components/AffiliateSection';
import { FaqSection } from './components/FaqSection';
import { isSupabaseConfigured } from './lib/supabase';
import { fetchCatalogFromSupabase } from './lib/dataService';

const AllEventsMap = lazy(() =>
    import('./components/AllEventsMap').then((mod) => ({ default: mod.AllEventsMap }))
);
const AdminPanel = lazy(() =>
    import('./components/AdminPanel').then((mod) => ({ default: mod.AdminPanel }))
);

const LOCAL_STORAGE_KEY_EVENTS = 'buitenbios_events_2026_v3';
const LOCAL_STORAGE_KEY_AFFILIATES = 'buitenbios_affiliates_2026_v3';

export const App: React.FC = () => {
    // Persistent events state
    const [events, setEvents] = useState<Event[]>(() => {
        try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY_EVENTS);
            return saved ? JSON.parse(saved) : initialEvents;
        } catch {
            return initialEvents;
        }
    });

    // Persistent affiliate services state
    const [affiliateServices, setAffiliateServices] = useState<AffiliateService[]>(() => {
        try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY_AFFILIATES);
            return saved ? JSON.parse(saved) : initialAffiliateServices;
        } catch {
            return initialAffiliateServices;
        }
    });

    // Filter state
    const [filters, setFilters] = useState<FilterState>({
        date: 'all',
        price: 'all',
        district: 'all',
        editionYear: 2026,
        searchQuery: ''
    });

    const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
    const [isAdminOpen, setIsAdminOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

    // Hydrate from Supabase when configured (keeps bundled defaults if DB is empty)
    useEffect(() => {
        if (!isSupabaseConfigured) return;
        let cancelled = false;
        fetchCatalogFromSupabase()
            .then((result) => {
                if (cancelled || !result) return;
                if (result.events.length > 0) setEvents(result.events);
                if (result.affiliateServices.length > 0) {
                    setAffiliateServices(result.affiliateServices);
                }
            })
            .catch((err) => {
                console.warn('Could not load live data from Supabase, using fallback:', err);
            });
        return () => {
            cancelled = true;
        };
    }, []);

    // Save changes to localStorage
    useEffect(() => {
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY_EVENTS, JSON.stringify(events));
        } catch (e) {
            console.error('Could not save events to localStorage', e);
        }
    }, [events]);

    useEffect(() => {
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY_AFFILIATES, JSON.stringify(affiliateServices));
        } catch (e) {
            console.error('Could not save affiliates to localStorage', e);
        }
    }, [affiliateServices]);

    const handleFilterChange = (newFilters: Partial<FilterState>) => {
        setFilters((prev) => ({ ...prev, ...newFilters }));
    };

    const handleResetFilters = () => {
        setFilters({
            date: 'all',
            price: 'all',
            district: 'all',
            editionYear: 2026,
            searchQuery: ''
        });
    };

    // Available program dates for date filter based on selected year
    const availableDates = useMemo(() => {
        const dates = new Set<string>();
        events.forEach((event) => {
            const yearsToCheck =
                filters.editionYear === 'all'
                    ? event.availableYears
                    : event.availableYears.includes(filters.editionYear)
                      ? [filters.editionYear]
                      : [];
            yearsToCheck.forEach((yr) => {
                event.editions[yr]?.program.forEach((film) => {
                    const match = film.date.match(/^(\d+\s[a-zA-Z]+)/);
                    if (match) dates.add(match[1]);
                });
            });
        });

        const monthOrder: Record<string, number> = {
            jan: 1, feb: 2, mrt: 3, apr: 4, mei: 5, jun: 6,
            jul: 7, aug: 8, sep: 9, okt: 10, nov: 11, dec: 12
        };

        return Array.from(dates).sort((a, b) => {
            const [dayA, monthStrA] = a.split(' ');
            const [dayB, monthStrB] = b.split(' ');
            const mA = monthOrder[monthStrA.slice(0, 3).toLowerCase()] || 99;
            const mB = monthOrder[monthStrB.slice(0, 3).toLowerCase()] || 99;
            if (mA !== mB) return mA - mB;
            return parseInt(dayA, 10) - parseInt(dayB, 10);
        });
    }, [events, filters.editionYear]);

    // Filtered events calculation
    const filteredEvents = useMemo(() => {
        return events.filter((event) => {
            // Filter by Edition Year
            if (filters.editionYear !== 'all') {
                if (!event.availableYears.includes(filters.editionYear as number)) {
                    return false;
                }
            }

            // Get target edition for price & date check
            const targetYear =
                filters.editionYear !== 'all'
                    ? (filters.editionYear as number)
                    : event.availableYears[0] || 2026;
            const edition = event.editions[targetYear] || Object.values(event.editions)[0];

            // Filter by Date
            if (filters.date !== 'all') {
                const matchingEditions =
                    filters.editionYear === 'all'
                        ? Object.values(event.editions)
                        : edition
                          ? [edition]
                          : [];
                const hasDate = matchingEditions.some((ed) =>
                    ed.program.some((film) => film.date.startsWith(filters.date))
                );
                if (!hasDate) return false;
            }

            // Filter by Price
            if (filters.price !== 'all') {
                if (filters.price === 'free' && edition?.price !== 'free') return false;
                if (filters.price === 'paid' && edition?.price !== 'paid') return false;
            }

            // Filter by District
            if (filters.district !== 'all') {
                if (event.district.toLowerCase() !== filters.district.toLowerCase()) {
                    return false;
                }
            }

            // Filter by Search Query
            if (filters.searchQuery.trim() !== '') {
                const query = filters.searchQuery.toLowerCase();
                const matchTitle = event.title.toLowerCase().includes(query);
                const matchLocation = event.location.toLowerCase().includes(query);
                const matchDesc = event.description.toLowerCase().includes(query);

                // Search inside film program
                const matchFilm = edition?.program.some(
                    (p) =>
                        p.title.toLowerCase().includes(query) ||
                        p.details?.genres?.some((g) => g.toLowerCase().includes(query))
                );

                if (!matchTitle && !matchLocation && !matchDesc && !matchFilm) {
                    return false;
                }
            }

            return true;
        });
    }, [events, filters]);

    const selectedEvent = events.find((e) => e.id === selectedEventId) || null;

    return (
        <div>
            <Header
                activeYear={filters.editionYear}
                onSelectYear={(yr) => handleFilterChange({ editionYear: yr })}
                onOpenAdmin={() => setIsAdminOpen(true)}
            />

            <main className="container">
                <FilterBar
                    filters={filters}
                    availableDates={availableDates}
                    onFilterChange={handleFilterChange}
                    onReset={handleResetFilters}
                />

                <div className="results-toolbar">
                    <span className="results-count">
                        {filteredEvents.length} {filteredEvents.length === 1 ? 'locatie' : 'locaties'} gevonden
                    </span>
                    <div className="view-toggle-group" role="tablist" aria-label="Weergave">
                        <button
                            className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                            onClick={() => setViewMode('grid')}
                            role="tab"
                            aria-selected={viewMode === 'grid'}
                        >
                            <LayoutGrid size={15} />
                            <span>Overzicht</span>
                        </button>
                        <button
                            className={`view-toggle-btn ${viewMode === 'map' ? 'active' : ''}`}
                            onClick={() => setViewMode('map')}
                            role="tab"
                            aria-selected={viewMode === 'map'}
                        >
                            <MapIcon size={15} />
                            <span>Kaart</span>
                        </button>
                    </div>
                </div>

                {viewMode === 'grid' ? (
                    <EventGrid
                        events={filteredEvents}
                        preferredYear={filters.editionYear}
                        onSelectEvent={(id) => setSelectedEventId(id)}
                    />
                ) : (
                    <Suspense fallback={<div className="map-loading-fallback large">Kaart laden...</div>}>
                        <AllEventsMap
                            events={filteredEvents}
                            preferredYear={filters.editionYear}
                            onSelectEvent={(id) => setSelectedEventId(id)}
                        />
                    </Suspense>
                )}

                <FaqSection />

                <AffiliateSection services={affiliateServices} />
            </main>

            <footer className="main-footer" style={{ borderTop: '1px solid var(--surface-border)', padding: '2.5rem 0', background: 'rgba(12, 15, 23, 0.9)' }}>
                <div className="container" style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    <nav aria-label="Snelkoppelingen evenementen" style={{ marginBottom: '1.25rem' }}>
                        <ul className="footer-event-links">
                            {events.map((ev) => (
                                <li key={ev.id}>
                                    <button
                                        onClick={() => {
                                            setSelectedEventId(ev.id);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                    >
                                        {ev.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <p style={{ marginBottom: '0.5rem' }}>&copy; 2026 Buitenbios Amsterdam. De ultieme openluchtcinema gids.</p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                        Onafhankelijke gids. Controleer altijd de officiële festivalwebsites voor de meest actuele informatie.
                    </p>
                </div>
            </footer>

            {/* EVENT DETAIL MODAL WITH MULTI-YEAR TAB SWITCHER */}
            {selectedEventId && (
                <EventModal
                    event={selectedEvent}
                    initialYear={filters.editionYear === 'all' ? 2026 : filters.editionYear}
                    affiliateServices={affiliateServices}
                    onClose={() => setSelectedEventId(null)}
                />
            )}

            {/* ADMIN DASHBOARD MODAL */}
            {isAdminOpen && (
                <Suspense fallback={null}>
                    <AdminPanel
                        events={events}
                        affiliateServices={affiliateServices}
                        onUpdateEvents={(newEvents) => setEvents(newEvents)}
                        onUpdateAffiliates={(newAffs) => setAffiliateServices(newAffs)}
                        onResetDefaults={() => {
                            setEvents(initialEvents);
                            setAffiliateServices(initialAffiliateServices);
                            localStorage.removeItem(LOCAL_STORAGE_KEY_EVENTS);
                            localStorage.removeItem(LOCAL_STORAGE_KEY_AFFILIATES);
                        }}
                        onClose={() => setIsAdminOpen(false)}
                    />
                </Suspense>
            )}
        </div>
    );
};

import React, { useEffect, useState } from 'react';
import {
    X,
    Plus,
    Download,
    Upload,
    Trash2,
    Film,
    Calendar,
    RotateCcw,
    Copy,
    CloudUpload,
    LogOut,
    Lock
} from 'lucide-react';
import { Event, AffiliateService, EventEdition, ProgramItem } from '../types';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { checkIsAdminEmail, syncCatalogToSupabase } from '../lib/dataService';

interface AdminPanelProps {
    events: Event[];
    affiliateServices: AffiliateService[];
    onUpdateEvents: (events: Event[]) => void;
    onUpdateAffiliates: (services: AffiliateService[]) => void;
    onResetDefaults: () => void;
    onClose: () => void;
}

const DISTRICTS = ['Centrum', 'Noord', 'Oost', 'West', 'Nieuw-West', 'Zuid', 'Zuidoost'];

export const AdminPanel: React.FC<AdminPanelProps> = ({
    events,
    affiliateServices,
    onUpdateEvents,
    onUpdateAffiliates,
    onResetDefaults,
    onClose
}) => {
    const [activeTab, setActiveTab] = useState<'events' | 'affiliates' | 'json'>('events');
    const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id || '');
    const [selectedYear, setSelectedYear] = useState<number>(events[0]?.availableYears[0] || 2026);
    const [newEventTitle, setNewEventTitle] = useState('');
    const [newEventDistrict, setNewEventDistrict] = useState('Centrum');
    const [customYear, setCustomYear] = useState('2027');
    const [importMessage, setImportMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

    // Supabase Auth & Sync state
    const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
    const [userEmail, setUserEmail] = useState<string | null>(null);
    const [isAdmin, setIsAdmin] = useState<boolean>(!isSupabaseConfigured);
    const [loginEmail, setLoginEmail] = useState('keeshendriks@gmail.com');
    const [loginPassword, setLoginPassword] = useState('');
    const [authMessage, setAuthMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);
    const [syncing, setSyncing] = useState(false);
    const [syncMessage, setSyncMessage] = useState<{ type: 'ok' | 'error'; text: string } | null>(null);

    // New film form state
    const [newFilmDate, setNewFilmDate] = useState('');
    const [newFilmTitle, setNewFilmTitle] = useState('');
    const [newFilmImdb, setNewFilmImdb] = useState('');
    const [newFilmRating, setNewFilmRating] = useState('');
    const [newFilmStreamUrl, setNewFilmStreamUrl] = useState('');
    const [newFilmStreamLabel, setNewFilmStreamLabel] = useState('');

    // New affiliate form state
    const [newAffName, setNewAffName] = useState('');
    const [newAffUrl, setNewAffUrl] = useState('');
    const [newAffCta, setNewAffCta] = useState('');
    const [newAffDesc, setNewAffDesc] = useState('');
    const [newAffLogo, setNewAffLogo] = useState('');
    const [newAffBadge, setNewAffBadge] = useState('');

    const selectedEvent = events.find((e) => e.id === selectedEventId) || events[0];
    const activeEdition: EventEdition | undefined = selectedEvent
        ? selectedEvent.editions[selectedYear] || selectedEvent.editions[selectedEvent.availableYears[0]]
        : undefined;

    useEffect(() => {
        if (selectedEvent && !selectedEvent.availableYears.includes(selectedYear)) {
            setSelectedYear(selectedEvent.availableYears[0] || 2026);
        }
    }, [selectedEvent, selectedYear]);

    useEffect(() => {
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [onClose]);

    // Check Supabase session & admin status
    useEffect(() => {
        if (!isSupabaseConfigured || !supabase) {
            setAuthLoading(false);
            setIsAdmin(true);
            return;
        }

        let active = true;
        const evaluateSession = async (email: string | null) => {
            if (!active) return;
            setUserEmail(email);
            if (!email) {
                setIsAdmin(false);
                setAuthLoading(false);
                return;
            }
            const allowed = await checkIsAdminEmail(email);
            if (!active) return;
            setIsAdmin(allowed);
            setAuthLoading(false);
        };

        supabase.auth.getSession().then(({ data }) => {
            evaluateSession(data.session?.user?.email ?? null);
        });

        const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
            evaluateSession(session?.user?.email ?? null);
        });

        return () => {
            active = false;
            sub.subscription.unsubscribe();
        };
    }, []);

    const handlePasswordLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!supabase || !loginEmail.trim() || !loginPassword) return;
        setAuthMessage(null);
        const { error } = await supabase.auth.signInWithPassword({
            email: loginEmail.trim(),
            password: loginPassword
        });
        if (error) {
            setAuthMessage({ type: 'error', text: error.message });
        } else {
            setLoginPassword('');
        }
    };

    const handleMagicLinkLogin = async () => {
        if (!supabase || !loginEmail.trim()) return;
        setAuthMessage(null);
        const { error } = await supabase.auth.signInWithOtp({
            email: loginEmail.trim(),
            options: { emailRedirectTo: window.location.origin }
        });
        if (error) {
            setAuthMessage({ type: 'error', text: error.message });
        } else {
            setAuthMessage({
                type: 'ok',
                text: `Inloglink verstuurd naar ${loginEmail.trim()}. Check je mailbox!`
            });
        }
    };

    const handleSignOut = async () => {
        if (!supabase) return;
        await supabase.auth.signOut();
        setSyncMessage(null);
    };

    const handleSyncToCloud = async () => {
        setSyncing(true);
        setSyncMessage(null);
        try {
            await syncCatalogToSupabase(events, affiliateServices);
            setSyncMessage({
                type: 'ok',
                text: `Opgeslagen in Supabase (${events.length} events, ${affiliateServices.length} partners).`
            });
        } catch (err) {
            setSyncMessage({
                type: 'error',
                text: err instanceof Error ? err.message : 'Opslaan naar Supabase mislukt.'
            });
        } finally {
            setSyncing(false);
        }
    };

    const updateSelectedEvent = (patch: Partial<Event>) => {
        if (!selectedEvent) return;
        onUpdateEvents(events.map((ev) => (ev.id === selectedEvent.id ? { ...ev, ...patch } : ev)));
    };

    const updateActiveEdition = (patch: Partial<EventEdition>) => {
        if (!selectedEvent || !activeEdition) return;
        const yr = activeEdition.year;
        onUpdateEvents(
            events.map((ev) =>
                ev.id === selectedEvent.id
                    ? {
                          ...ev,
                          editions: {
                              ...ev.editions,
                              [yr]: { ...ev.editions[yr], ...patch }
                          }
                      }
                    : ev
            )
        );
    };

    const updateProgramItem = (index: number, patch: Partial<ProgramItem>) => {
        if (!activeEdition) return;
        const updated = activeEdition.program.map((item, i) =>
            i === index ? { ...item, ...patch } : item
        );
        updateActiveEdition({ program: updated });
    };

    const handleAddFilm = () => {
        if (!activeEdition || !newFilmTitle.trim()) return;
        const parsedRating = newFilmRating.trim() ? parseFloat(newFilmRating) : null;
        const item: ProgramItem = {
            date: newFilmDate.trim() || 'Nog te bevestigen',
            title: newFilmTitle.trim(),
            imdb: newFilmImdb.trim() || null,
            imdbRating: parsedRating !== null && Number.isFinite(parsedRating) ? parsedRating : null,
            streamUrl: newFilmStreamUrl.trim() || null,
            streamLabel: newFilmStreamLabel.trim() || undefined
        };
        updateActiveEdition({ program: [...activeEdition.program, item] });
        setNewFilmDate('');
        setNewFilmTitle('');
        setNewFilmImdb('');
        setNewFilmRating('');
        setNewFilmStreamUrl('');
        setNewFilmStreamLabel('');
    };

    const handleDeleteFilm = (index: number) => {
        if (!activeEdition) return;
        updateActiveEdition({
            program: activeEdition.program.filter((_, i) => i !== index)
        });
    };

    const handleAddEvent = () => {
        if (!newEventTitle.trim()) return;
        const baseId = newEventTitle
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '');
        const uniqueId = events.some((e) => e.id === baseId) ? `${baseId}-${Date.now()}` : baseId;
        const newEventObj: Event = {
            id: uniqueId,
            title: newEventTitle.trim(),
            district: newEventDistrict,
            location: 'Locatie op te geven, Amsterdam',
            coords: { latitude: 52.3676, longitude: 4.9041 },
            gmaps: 'https://maps.google.com',
            description: 'Beschrijving van de buitenbioscoop.',
            imageUrl: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800',
            imageGallery: [],
            availableYears: [2026],
            editions: {
                2026: {
                    year: 2026,
                    period: 'Augustus 2026',
                    months: ['august'],
                    price: 'paid',
                    ticketPrice: '€15',
                    startTime: '21:00',
                    languageDetails: { spoken: 'Engels', subtitles: 'Nederlands' },
                    program: [],
                    extras: []
                }
            }
        };

        onUpdateEvents([...events, newEventObj]);
        setSelectedEventId(uniqueId);
        setSelectedYear(2026);
        setNewEventTitle('');
    };

    const handleDeleteEvent = (id: string) => {
        if (!confirm('Weet je zeker dat je dit evenement wilt verwijderen?')) return;
        const remaining = events.filter((e) => e.id !== id);
        onUpdateEvents(remaining);
        if (selectedEventId === id) {
            setSelectedEventId(remaining[0]?.id || '');
            setSelectedYear(remaining[0]?.availableYears[0] || 2026);
        }
    };

    const handleAddEdition = (year: number, cloneCurrent: boolean) => {
        if (!selectedEvent || Number.isNaN(year) || year < 2020 || year > 2100) return;
        if (selectedEvent.availableYears.includes(year)) {
            setSelectedYear(year);
            return;
        }
        const newEdition: EventEdition =
            cloneCurrent && activeEdition
                ? {
                      ...activeEdition,
                      year,
                      period: `Zomer ${year}`,
                      program: activeEdition.program.map((p) => ({ ...p })),
                      extras: activeEdition.extras ? [...activeEdition.extras] : []
                  }
                : {
                      year,
                      period: `Zomer ${year}`,
                      months: ['august'],
                      price: 'paid',
                      ticketPrice: '€15',
                      startTime: '21:00',
                      languageDetails: { spoken: 'Engels', subtitles: 'Nederlands' },
                      program: [],
                      extras: []
                  };

        onUpdateEvents(
            events.map((ev) =>
                ev.id === selectedEvent.id
                    ? {
                          ...ev,
                          availableYears: [...ev.availableYears, year].sort((a, b) => b - a),
                          editions: { ...ev.editions, [year]: newEdition }
                      }
                    : ev
            )
        );
        setSelectedYear(year);
    };

    const handleUpdateAffiliate = (id: string, patch: Partial<AffiliateService>) => {
        onUpdateAffiliates(
            affiliateServices.map((aff) => (aff.id === id ? { ...aff, ...patch } : aff))
        );
    };

    const handleAddAffiliate = () => {
        if (!newAffName.trim() || !newAffUrl.trim()) return;
        const baseId = newAffName
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-');
        const newAff: AffiliateService = {
            id: affiliateServices.some((a) => a.id === baseId) ? `${baseId}-${Date.now()}` : baseId,
            name: newAffName.trim(),
            description: newAffDesc.trim() || 'Partner streaming dienst',
            logoUrl:
                newAffLogo.trim() ||
                'https://placehold.co/150x50/161c2d/ffffff?text=' + encodeURIComponent(newAffName.trim()),
            affiliateUrl: newAffUrl.trim(),
            ctaText: newAffCta.trim() || 'Bekijk Aanbod',
            badgeText: newAffBadge.trim() || undefined
        };

        onUpdateAffiliates([...affiliateServices, newAff]);
        setNewAffName('');
        setNewAffUrl('');
        setNewAffCta('');
        setNewAffDesc('');
        setNewAffLogo('');
        setNewAffBadge('');
    };

    const handleExportJSON = () => {
        const dataStr =
            'data:text/json;charset=utf-8,' +
            encodeURIComponent(JSON.stringify({ events, affiliateServices }, null, 2));
        const downloadAnchor = document.createElement('a');
        downloadAnchor.setAttribute('href', dataStr);
        downloadAnchor.setAttribute('download', 'buitenbios-data.json');
        document.body.appendChild(downloadAnchor);
        downloadAnchor.click();
        downloadAnchor.remove();
    };

    const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {
                const parsed = JSON.parse(String(reader.result));
                if (!Array.isArray(parsed.events) || !Array.isArray(parsed.affiliateServices)) {
                    throw new Error('JSON mist "events" of "affiliateServices" array.');
                }
                onUpdateEvents(parsed.events);
                onUpdateAffiliates(parsed.affiliateServices);
                setSelectedEventId(parsed.events[0]?.id || '');
                setSelectedYear(parsed.events[0]?.availableYears?.[0] || 2026);
                setImportMessage({
                    type: 'ok',
                    text: `${parsed.events.length} evenementen en ${parsed.affiliateServices.length} partners geïmporteerd!`
                });
            } catch (err) {
                setImportMessage({
                    type: 'error',
                    text: err instanceof Error ? err.message : 'Ongeldig JSON-bestand.'
                });
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    };

    const handleReset = () => {
        if (!confirm('Alle lokale wijzigingen wissen en terugzetten naar de standaarddata?')) return;
        onResetDefaults();
        setImportMessage({ type: 'ok', text: 'Teruggezet naar standaarddata.' });
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
                <div className="admin-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="brand-icon" style={{ width: 36, height: 36 }}>
                            <Film size={20} />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '1.4rem' }}>Buitenbios Beheerders Dashboard</h2>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                Beheer evenementen, filmlijsten, jaaredities en affiliate links (opgeslagen in browser)
                            </p>
                        </div>
                    </div>

                    <button
                        className="modal-close-btn"
                        style={{ position: 'static' }}
                        onClick={onClose}
                        aria-label="Sluit admin"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* SUPABASE AUTH / SYNC BAR */}
                {isSupabaseConfigured ? (
                    authLoading ? (
                        <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
                            Sessie controleren...
                        </div>
                    ) : !userEmail || !isAdmin ? (
                        <div className="admin-panel-card" style={{ maxWidth: 440, margin: '2rem auto', textAlign: 'center' }}>
                            <Lock size={32} style={{ color: 'var(--primary-accent)', marginBottom: '0.75rem' }} />
                            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>Admin Inloggen</h3>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                                {userEmail && !isAdmin
                                    ? `Ingelogd als ${userEmail}, maar dit account heeft geen admin-rechten.`
                                    : 'Log in met je beheeraccount om de live database te bewerken.'}
                            </p>

                            {userEmail && !isAdmin ? (
                                <button onClick={handleSignOut} className="btn-secondary">
                                    <LogOut size={15} style={{ display: 'inline', marginRight: 6 }} />
                                    Uitloggen
                                </button>
                            ) : (
                                <form onSubmit={handlePasswordLogin} style={{ textAlign: 'left' }}>
                                    <div className="admin-form-group">
                                        <label>E-mailadres</label>
                                        <input
                                            type="email"
                                            required
                                            value={loginEmail}
                                            onChange={(e) => setLoginEmail(e.target.value)}
                                        />
                                    </div>
                                    <div className="admin-form-group">
                                        <label>Wachtwoord</label>
                                        <input
                                            type="password"
                                            placeholder="Wachtwoord (of gebruik magic link)"
                                            value={loginPassword}
                                            onChange={(e) => setLoginPassword(e.target.value)}
                                        />
                                    </div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '1rem' }}>
                                        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                                            Inloggen met wachtwoord
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleMagicLinkLogin}
                                            className="btn-secondary"
                                            style={{ width: '100%' }}
                                        >
                                            Stuur magic link per e-mail
                                        </button>
                                    </div>
                                </form>
                            )}

                            {authMessage && (
                                <p
                                    style={{
                                        marginTop: '1rem',
                                        fontSize: '0.85rem',
                                        color:
                                            authMessage.type === 'ok'
                                                ? 'var(--badge-free-text)'
                                                : 'var(--badge-paid-text)'
                                    }}
                                >
                                    {authMessage.text}
                                </p>
                            )}
                        </div>
                    ) : (
                        <div className="admin-cloud-bar">
                            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                                Ingelogd als <strong style={{ color: 'var(--text-main)' }}>{userEmail}</strong>
                                {syncMessage && (
                                    <span
                                        style={{
                                            marginLeft: '0.75rem',
                                            fontWeight: 600,
                                            color:
                                                syncMessage.type === 'ok'
                                                    ? 'var(--badge-free-text)'
                                                    : 'var(--badge-paid-text)'
                                        }}
                                    >
                                        {syncMessage.text}
                                    </span>
                                )}
                            </div>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                <button
                                    onClick={handleSyncToCloud}
                                    disabled={syncing}
                                    className="btn-primary"
                                    style={{ padding: '0.45rem 1rem', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                                >
                                    <CloudUpload size={15} />
                                    <span>{syncing ? 'Opslaan...' : 'Opslaan naar Supabase'}</span>
                                </button>
                                <button
                                    onClick={handleSignOut}
                                    className="btn-secondary"
                                    style={{ padding: '0.45rem 0.9rem', fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                                >
                                    <LogOut size={14} />
                                    <span>Uitloggen</span>
                                </button>
                            </div>
                        </div>
                    )
                ) : (
                    <div className="admin-local-notice">
                        Lokale modus: wijzigingen worden alleen in deze browser opgeslagen. Voeg{' '}
                        <code>VITE_SUPABASE_URL</code> en <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> toe om live te publiceren (zie <code>.env.example</code>).
                    </div>
                )}

                {(!isSupabaseConfigured || (!authLoading && isAdmin)) && (
                <>
                {/* NAV TABS */}
                <div className="admin-nav-tabs">
                    <button
                        className={`tab-btn ${activeTab === 'events' ? 'active' : ''}`}
                        onClick={() => setActiveTab('events')}
                    >
                        Evenementen & Edities ({events.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'affiliates' ? 'active' : ''}`}
                        onClick={() => setActiveTab('affiliates')}
                    >
                        Affiliate Partners ({affiliateServices.length})
                    </button>
                    <button
                        className={`tab-btn ${activeTab === 'json' ? 'active' : ''}`}
                        onClick={() => setActiveTab('json')}
                    >
                        Import / Export / Reset
                    </button>
                </div>

                {/* TAB 1: EVENTS */}
                {activeTab === 'events' && (
                    <div className="admin-events-layout">
                        {/* LEFT COLUMN: EVENT LIST */}
                        <div className="admin-panel-card">
                            <h3 style={{ fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                                Evenementen ({events.length})
                            </h3>

                            <div className="admin-event-list">
                                {events.map((ev) => (
                                    <button
                                        key={ev.id}
                                        onClick={() => {
                                            setSelectedEventId(ev.id);
                                            setSelectedYear(ev.availableYears[0] || 2026);
                                        }}
                                        className={`admin-event-item ${selectedEvent?.id === ev.id ? 'active' : ''}`}
                                    >
                                        <span>{ev.title}</span>
                                    </button>
                                ))}
                            </div>

                            <div style={{ borderTop: '1px solid var(--surface-border)', paddingTop: '0.85rem' }}>
                                <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                                    Nieuw Evenement
                                </div>
                                <input
                                    type="text"
                                    placeholder="Titel..."
                                    value={newEventTitle}
                                    onChange={(e) => setNewEventTitle(e.target.value)}
                                    className="admin-input-sm"
                                />
                                <select
                                    value={newEventDistrict}
                                    onChange={(e) => setNewEventDistrict(e.target.value)}
                                    className="admin-input-sm"
                                >
                                    {DISTRICTS.map((d) => (
                                        <option key={d} value={d}>
                                            {d}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    onClick={handleAddEvent}
                                    className="btn-primary"
                                    style={{
                                        width: '100%',
                                        padding: '0.5rem',
                                        fontSize: '0.82rem',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        gap: '0.3rem'
                                    }}
                                >
                                    <Plus size={14} />
                                    <span>Toevoegen</span>
                                </button>
                            </div>
                        </div>

                        {/* RIGHT COLUMN: SELECTED EVENT EDITOR */}
                        {selectedEvent ? (
                            <div className="admin-panel-card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                                    <h3 style={{ fontSize: '1.15rem' }}>{selectedEvent.title}</h3>
                                    <button
                                        onClick={() => handleDeleteEvent(selectedEvent.id)}
                                        style={{ color: '#f87171', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem', fontWeight: 600 }}
                                    >
                                        <Trash2 size={14} />
                                        <span>Verwijder evenement</span>
                                    </button>
                                </div>

                                <div className="admin-grid-2">
                                    <div className="admin-form-group">
                                        <label>Titel</label>
                                        <input
                                            type="text"
                                            value={selectedEvent.title}
                                            onChange={(e) => updateSelectedEvent({ title: e.target.value })}
                                        />
                                    </div>
                                    <div className="admin-form-group">
                                        <label>Stadsdeel</label>
                                        <select
                                            value={selectedEvent.district}
                                            onChange={(e) => updateSelectedEvent({ district: e.target.value })}
                                        >
                                            {DISTRICTS.map((d) => (
                                                <option key={d} value={d}>
                                                    {d}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="admin-grid-2">
                                    <div className="admin-form-group">
                                        <label>Locatie</label>
                                        <input
                                            type="text"
                                            value={selectedEvent.location}
                                            onChange={(e) => updateSelectedEvent({ location: e.target.value })}
                                        />
                                    </div>
                                    <div className="admin-form-group">
                                        <label>Hoofdafbeelding URL</label>
                                        <input
                                            type="text"
                                            value={selectedEvent.imageUrl}
                                            onChange={(e) => updateSelectedEvent({ imageUrl: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="admin-form-group">
                                    <label>Omschrijving</label>
                                    <textarea
                                        rows={2}
                                        value={selectedEvent.description}
                                        onChange={(e) => updateSelectedEvent({ description: e.target.value })}
                                    />
                                </div>

                                {/* EDITION SELECTOR & CREATOR */}
                                <div className="admin-section-divider">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                                        <h4 style={{ fontSize: '0.98rem', color: 'var(--primary-accent)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                            <Calendar size={16} />
                                            <span>Editie bewerken:</span>
                                        </h4>
                                        <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                            {selectedEvent.availableYears.map((yr) => (
                                                <button
                                                    key={yr}
                                                    onClick={() => setSelectedYear(yr)}
                                                    className={`tab-btn ${activeEdition?.year === yr ? 'active' : ''}`}
                                                    style={{ padding: '0.3rem 0.85rem', fontSize: '0.8rem' }}
                                                >
                                                    {yr}
                                                </button>
                                            ))}
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                                <input
                                                    type="number"
                                                    value={customYear}
                                                    onChange={(e) => setCustomYear(e.target.value)}
                                                    style={{ width: 70, padding: '0.3rem 0.45rem', fontSize: '0.8rem', background: '#000', border: '1px solid var(--surface-border)', color: '#fff', borderRadius: 6 }}
                                                />
                                                <button
                                                    onClick={() => handleAddEdition(parseInt(customYear, 10), false)}
                                                    className="tab-btn"
                                                    style={{ padding: '0.3rem 0.65rem', fontSize: '0.78rem' }}
                                                    title="Lege editie toevoegen"
                                                >
                                                    + Jaar
                                                </button>
                                                <button
                                                    onClick={() => handleAddEdition(parseInt(customYear, 10), true)}
                                                    className="tab-btn"
                                                    style={{ padding: '0.3rem 0.65rem', fontSize: '0.78rem' }}
                                                    title="Huidige editie kopiëren naar nieuw jaar"
                                                >
                                                    <Copy size={12} style={{ display: 'inline', marginRight: 3 }} />
                                                    Kopieer
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {activeEdition && (
                                        <>
                                            <div className="admin-grid-2">
                                                <div className="admin-form-group">
                                                    <label>Periode ({activeEdition.year})</label>
                                                    <input
                                                        type="text"
                                                        value={activeEdition.period}
                                                        onChange={(e) => updateActiveEdition({ period: e.target.value })}
                                                    />
                                                </div>
                                                <div className="admin-form-group">
                                                    <label>Starttijd</label>
                                                    <input
                                                        type="text"
                                                        value={activeEdition.startTime}
                                                        onChange={(e) => updateActiveEdition({ startTime: e.target.value })}
                                                    />
                                                </div>
                                            </div>

                                            <div className="admin-grid-2">
                                                <div className="admin-form-group">
                                                    <label>Prijstype</label>
                                                    <select
                                                        value={activeEdition.price}
                                                        onChange={(e) =>
                                                            updateActiveEdition({ price: e.target.value as 'free' | 'paid' })
                                                        }
                                                    >
                                                        <option value="free">Gratis</option>
                                                        <option value="paid">Betaald</option>
                                                    </select>
                                                </div>
                                                <div className="admin-form-group">
                                                    <label>Prijslabel</label>
                                                    <input
                                                        type="text"
                                                        value={activeEdition.ticketPrice}
                                                        onChange={(e) => updateActiveEdition({ ticketPrice: e.target.value })}
                                                    />
                                                </div>
                                            </div>

                                            <div className="admin-grid-2">
                                                <div className="admin-form-group">
                                                    <label>Ticketlink URL</label>
                                                    <input
                                                        type="text"
                                                        placeholder="https://..."
                                                        value={activeEdition.ticketLink || ''}
                                                        onChange={(e) =>
                                                            updateActiveEdition({ ticketLink: e.target.value || null })
                                                        }
                                                    />
                                                </div>
                                                <div className="admin-form-group">
                                                    <label>Website URL</label>
                                                    <input
                                                        type="text"
                                                        placeholder="https://..."
                                                        value={activeEdition.website || ''}
                                                        onChange={(e) =>
                                                            updateActiveEdition({ website: e.target.value || null })
                                                        }
                                                    />
                                                </div>
                                            </div>

                                            {/* FILM PROGRAM EDITOR */}
                                            <div style={{ marginTop: '1rem' }}>
                                                <h5 style={{ fontSize: '0.9rem', marginBottom: '0.65rem', color: 'var(--accent-cyan)' }}>
                                                    Filmprogramma {activeEdition.year} ({activeEdition.program.length})
                                                </h5>

                                                <div className="admin-film-list">
                                                    {activeEdition.program.map((item, idx) => (
                                                        <div key={idx} className="admin-film-row">
                                                            <input
                                                                type="text"
                                                                value={item.date}
                                                                placeholder="Datum"
                                                                onChange={(e) => updateProgramItem(idx, { date: e.target.value })}
                                                                className="admin-film-date"
                                                            />
                                                            <input
                                                                type="text"
                                                                value={item.title}
                                                                placeholder="Filmtitel"
                                                                onChange={(e) => updateProgramItem(idx, { title: e.target.value })}
                                                                className="admin-film-title"
                                                            />
                                                            <input
                                                                type="text"
                                                                value={item.imdb || ''}
                                                                placeholder="IMDb (tt...)"
                                                                onChange={(e) =>
                                                                    updateProgramItem(idx, { imdb: e.target.value || null })
                                                                }
                                                                className="admin-film-imdb"
                                                            />
                                                            <input
                                                                type="number"
                                                                step="0.1"
                                                                min="0"
                                                                max="10"
                                                                value={item.imdbRating ?? ''}
                                                                placeholder="Score"
                                                                onChange={(e) =>
                                                                    updateProgramItem(idx, {
                                                                        imdbRating: e.target.value ? parseFloat(e.target.value) : null
                                                                    })
                                                                }
                                                                className="admin-film-rating"
                                                            />
                                                            <input
                                                                type="text"
                                                                value={item.streamUrl || ''}
                                                                placeholder="Stream/Affiliate URL"
                                                                onChange={(e) =>
                                                                    updateProgramItem(idx, { streamUrl: e.target.value || null })
                                                                }
                                                                className="admin-film-stream"
                                                            />
                                                            <button
                                                                onClick={() => handleDeleteFilm(idx)}
                                                                style={{ color: '#f87171', padding: '0.35rem' }}
                                                                title="Verwijder film"
                                                            >
                                                                <Trash2 size={14} />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="admin-film-add">
                                                    <div className="admin-grid-2">
                                                        <input
                                                            type="text"
                                                            placeholder="Datum (bv. 20 aug)"
                                                            value={newFilmDate}
                                                            onChange={(e) => setNewFilmDate(e.target.value)}
                                                            className="admin-input-sm"
                                                        />
                                                        <input
                                                            type="text"
                                                            placeholder="Filmtitel *"
                                                            value={newFilmTitle}
                                                            onChange={(e) => setNewFilmTitle(e.target.value)}
                                                            className="admin-input-sm"
                                                        />
                                                        <input
                                                            type="text"
                                                            placeholder="IMDb ID (bv. tt15239678)"
                                                            value={newFilmImdb}
                                                            onChange={(e) => setNewFilmImdb(e.target.value)}
                                                            className="admin-input-sm"
                                                        />
                                                        <input
                                                            type="number"
                                                            step="0.1"
                                                            min="0"
                                                            max="10"
                                                            placeholder="IMDb rating (bv. 8.4)"
                                                            value={newFilmRating}
                                                            onChange={(e) => setNewFilmRating(e.target.value)}
                                                            className="admin-input-sm"
                                                        />
                                                        <input
                                                            type="text"
                                                            placeholder="Affiliate stream link (optioneel)"
                                                            value={newFilmStreamUrl}
                                                            onChange={(e) => setNewFilmStreamUrl(e.target.value)}
                                                            className="admin-input-sm"
                                                        />
                                                    </div>
                                                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                                        <input
                                                            type="text"
                                                            placeholder="Stream label (bv. MUBI / Cineville)"
                                                            value={newFilmStreamLabel}
                                                            onChange={(e) => setNewFilmStreamLabel(e.target.value)}
                                                            className="admin-input-sm"
                                                            style={{ marginBottom: 0, flex: 1 }}
                                                        />
                                                        <button
                                                            onClick={handleAddFilm}
                                                            className="btn-primary"
                                                            style={{ padding: '0.45rem 1rem', fontSize: '0.82rem', whiteSpace: 'nowrap' }}
                                                        >
                                                            + Film toevoegen
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <div className="admin-panel-card">Selecteer een evenement uit de lijst.</div>
                        )}
                    </div>
                )}

                {/* TAB 2: AFFILIATES */}
                {activeTab === 'affiliates' && (
                    <div>
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>
                            Affiliate & Streaming Partners Beheren
                        </h3>
                        <div className="admin-affiliates-grid">
                            {affiliateServices.map((aff) => (
                                <div key={aff.id} className="admin-panel-card">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                                        <strong>{aff.name}</strong>
                                        <button
                                            onClick={() =>
                                                onUpdateAffiliates(affiliateServices.filter((a) => a.id !== aff.id))
                                            }
                                            style={{ color: '#f87171' }}
                                            title="Verwijder partner"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                    <input
                                        type="text"
                                        className="admin-input-sm"
                                        value={aff.name}
                                        placeholder="Naam"
                                        onChange={(e) => handleUpdateAffiliate(aff.id, { name: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        className="admin-input-sm"
                                        value={aff.affiliateUrl}
                                        placeholder="Affiliate URL"
                                        onChange={(e) =>
                                            handleUpdateAffiliate(aff.id, { affiliateUrl: e.target.value })
                                        }
                                    />
                                    <input
                                        type="text"
                                        className="admin-input-sm"
                                        value={aff.ctaText}
                                        placeholder="CTA knoptekst"
                                        onChange={(e) => handleUpdateAffiliate(aff.id, { ctaText: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        className="admin-input-sm"
                                        value={aff.badgeText || ''}
                                        placeholder="Badge (optioneel, bv. Partner Tip)"
                                        onChange={(e) =>
                                            handleUpdateAffiliate(aff.id, { badgeText: e.target.value || undefined })
                                        }
                                    />
                                    <input
                                        type="text"
                                        className="admin-input-sm"
                                        value={aff.description}
                                        placeholder="Omschrijving"
                                        style={{ marginBottom: 0 }}
                                        onChange={(e) =>
                                            handleUpdateAffiliate(aff.id, { description: e.target.value })
                                        }
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="admin-panel-card" style={{ marginTop: '1.5rem' }}>
                            <h4 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Nieuwe Partner Link Toevoegen</h4>
                            <div className="admin-grid-2">
                                <div className="admin-form-group">
                                    <label>Naam Partner *</label>
                                    <input type="text" placeholder="bijv. MUBI" value={newAffName} onChange={(e) => setNewAffName(e.target.value)} />
                                </div>
                                <div className="admin-form-group">
                                    <label>Affiliate URL / Tracking Link *</label>
                                    <input type="text" placeholder="https://..." value={newAffUrl} onChange={(e) => setNewAffUrl(e.target.value)} />
                                </div>
                                <div className="admin-form-group">
                                    <label>Knop Tekst (CTA)</label>
                                    <input type="text" placeholder="bijv. 30 Dagen Gratis" value={newAffCta} onChange={(e) => setNewAffCta(e.target.value)} />
                                </div>
                                <div className="admin-form-group">
                                    <label>Logo URL (optioneel)</label>
                                    <input type="text" placeholder="https://..." value={newAffLogo} onChange={(e) => setNewAffLogo(e.target.value)} />
                                </div>
                                <div className="admin-form-group">
                                    <label>Badge (optioneel)</label>
                                    <input type="text" placeholder="bijv. Tip" value={newAffBadge} onChange={(e) => setNewAffBadge(e.target.value)} />
                                </div>
                                <div className="admin-form-group">
                                    <label>Korte Omschrijving</label>
                                    <input type="text" placeholder="Omschrijving..." value={newAffDesc} onChange={(e) => setNewAffDesc(e.target.value)} />
                                </div>
                            </div>
                            <button onClick={handleAddAffiliate} className="btn-primary">
                                Partner Toevoegen
                            </button>
                        </div>
                    </div>
                )}

                {/* TAB 3: JSON IMPORT / EXPORT / RESET */}
                {activeTab === 'json' && (
                    <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                            Backup, Importeren & Reset
                        </h3>
                        <p style={{ color: 'var(--text-muted)', maxWidth: 540, margin: '0 auto 1.75rem', fontSize: '0.9rem' }}>
                            Wijzigingen in dit admin panel worden lokaal in je browser opgeslagen. Exporteer de JSON om je data in de Git-repo te zetten zodat alle bezoekers de updates zien.
                        </p>

                        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                            <button
                                onClick={handleExportJSON}
                                className="btn-primary"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
                            >
                                <Download size={18} />
                                <span>Exporteer JSON</span>
                            </button>

                            <label
                                className="btn-secondary"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
                            >
                                <Upload size={18} />
                                <span>Importeer JSON</span>
                                <input
                                    type="file"
                                    accept=".json,application/json"
                                    onChange={handleImportJSON}
                                    style={{ display: 'none' }}
                                />
                            </label>

                            <button
                                onClick={handleReset}
                                className="btn-secondary"
                                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#f87171' }}
                            >
                                <RotateCcw size={16} />
                                <span>Reset standaarddata</span>
                            </button>
                        </div>

                        {importMessage && (
                            <p
                                style={{
                                    marginTop: '1.25rem',
                                    fontSize: '0.9rem',
                                    fontWeight: 600,
                                    color: importMessage.type === 'ok' ? 'var(--badge-free-text)' : 'var(--badge-paid-text)'
                                }}
                            >
                                {importMessage.text}
                            </p>
                        )}
                    </div>
                )}
                </>
                )}
            </div>
        </div>
    );
};

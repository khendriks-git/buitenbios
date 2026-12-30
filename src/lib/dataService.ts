import { supabase } from './supabase';
import { AffiliateService, Event, EventEdition, ProgramItem } from '../types';

interface DbEventRow {
    id: string;
    title: string;
    district: string;
    location: string;
    latitude: number;
    longitude: number;
    gmaps: string;
    description: string;
    image_url: string;
    image_gallery: string[] | null;
    sort_order: number;
}

interface DbEditionRow {
    event_id: string;
    year: number;
    period: string;
    months: string[] | null;
    price: 'free' | 'paid';
    ticket_price: string;
    start_time: string;
    spoken_lang: string;
    subtitles: string;
    description: string | null;
    website: string | null;
    ticket_link: string | null;
    image_url: string | null;
    extras: string[] | null;
    program: ProgramItem[] | null;
}

interface DbAffiliateRow {
    id: string;
    name: string;
    description: string;
    logo_url: string;
    affiliate_url: string;
    cta_text: string;
    badge_text: string | null;
    sort_order: number;
}

export async function fetchCatalogFromSupabase(): Promise<{
    events: Event[];
    affiliateServices: AffiliateService[];
} | null> {
    if (!supabase) return null;

    const [eventsRes, editionsRes, affiliatesRes] = await Promise.all([
        supabase
            .from('events')
            .select('*')
            .order('sort_order', { ascending: true })
            .order('title', { ascending: true }),
        supabase.from('event_editions').select('*').order('year', { ascending: false }),
        supabase
            .from('affiliate_services')
            .select('*')
            .order('sort_order', { ascending: true })
            .order('name', { ascending: true })
    ]);

    if (eventsRes.error) throw eventsRes.error;
    if (editionsRes.error) throw editionsRes.error;
    if (affiliatesRes.error) throw affiliatesRes.error;

    const dbEvents = (eventsRes.data || []) as DbEventRow[];
    const dbEditions = (editionsRes.data || []) as DbEditionRow[];
    const dbAffiliates = (affiliatesRes.data || []) as DbAffiliateRow[];

    const editionsByEvent = new Map<string, Record<number, EventEdition>>();
    for (const row of dbEditions) {
        if (!editionsByEvent.has(row.event_id)) {
            editionsByEvent.set(row.event_id, {});
        }
        editionsByEvent.get(row.event_id)![row.year] = {
            year: row.year,
            period: row.period,
            months: Array.isArray(row.months) ? row.months : [],
            price: row.price === 'free' ? 'free' : 'paid',
            ticketPrice: row.ticket_price,
            startTime: row.start_time,
            languageDetails: {
                spoken: row.spoken_lang,
                subtitles: row.subtitles
            },
            description: row.description ?? undefined,
            website: row.website,
            ticketLink: row.ticket_link,
            imageUrl: row.image_url ?? undefined,
            extras: Array.isArray(row.extras) ? row.extras : [],
            program: Array.isArray(row.program) ? row.program : []
        };
    }

    const events: Event[] = dbEvents.map((row) => {
        const editions = editionsByEvent.get(row.id) || {};
        const availableYears = Object.keys(editions)
            .map((y) => parseInt(y, 10))
            .sort((a, b) => b - a);
        return {
            id: row.id,
            title: row.title,
            district: row.district,
            location: row.location,
            coords: { latitude: row.latitude, longitude: row.longitude },
            gmaps: row.gmaps,
            description: row.description,
            imageUrl: row.image_url,
            imageGallery: Array.isArray(row.image_gallery) ? row.image_gallery : [],
            availableYears,
            editions
        };
    });

    const affiliateServices: AffiliateService[] = dbAffiliates.map((row) => ({
        id: row.id,
        name: row.name,
        description: row.description,
        logoUrl: row.logo_url,
        affiliateUrl: row.affiliate_url,
        ctaText: row.cta_text,
        badgeText: row.badge_text ?? undefined
    }));

    return { events, affiliateServices };
}

export async function checkIsAdminEmail(email: string): Promise<boolean> {
    if (!supabase || !email) return false;
    const { data, error } = await supabase
        .from('admin_emails')
        .select('email')
        .ilike('email', email)
        .maybeSingle();
    if (error) return false;
    return Boolean(data?.email);
}

export async function syncCatalogToSupabase(
    events: Event[],
    affiliateServices: AffiliateService[]
): Promise<void> {
    if (!supabase) throw new Error('Supabase is niet geconfigureerd.');

    // Upsert events
    const eventRows = events.map((ev, index) => ({
        id: ev.id,
        title: ev.title,
        district: ev.district,
        location: ev.location,
        latitude: ev.coords.latitude,
        longitude: ev.coords.longitude,
        gmaps: ev.gmaps,
        description: ev.description,
        image_url: ev.imageUrl,
        image_gallery: ev.imageGallery,
        sort_order: index,
        updated_at: new Date().toISOString()
    }));

    if (eventRows.length > 0) {
        const { error } = await supabase.from('events').upsert(eventRows, { onConflict: 'id' });
        if (error) throw error;
    }

    // Delete removed events
    const { data: existingEvents, error: fetchEvErr } = await supabase.from('events').select('id');
    if (fetchEvErr) throw fetchEvErr;
    const keepEventIds = new Set(events.map((e) => e.id));
    const removedEventIds = (existingEvents || [])
        .map((r: { id: string }) => r.id)
        .filter((id) => !keepEventIds.has(id));
    if (removedEventIds.length > 0) {
        const { error } = await supabase.from('events').delete().in('id', removedEventIds);
        if (error) throw error;
    }

    // Upsert all editions
    const editionRows: DbEditionRow[] = [];
    for (const ev of events) {
        for (const ed of Object.values(ev.editions)) {
            editionRows.push({
                event_id: ev.id,
                year: ed.year,
                period: ed.period,
                months: ed.months || [],
                price: ed.price,
                ticket_price: ed.ticketPrice,
                start_time: ed.startTime,
                spoken_lang: ed.languageDetails?.spoken || '',
                subtitles: ed.languageDetails?.subtitles || '',
                description: ed.description ?? null,
                website: ed.website ?? null,
                ticket_link: ed.ticketLink ?? null,
                image_url: ed.imageUrl ?? null,
                extras: ed.extras || [],
                program: ed.program || []
            });
        }
    }

    if (editionRows.length > 0) {
        const { error } = await supabase
            .from('event_editions')
            .upsert(editionRows, { onConflict: 'event_id,year' });
        if (error) throw error;
    }

    // Upsert affiliates
    const affiliateRows = affiliateServices.map((aff, index) => ({
        id: aff.id,
        name: aff.name,
        description: aff.description,
        logo_url: aff.logoUrl,
        affiliate_url: aff.affiliateUrl,
        cta_text: aff.ctaText,
        badge_text: aff.badgeText ?? null,
        sort_order: index,
        updated_at: new Date().toISOString()
    }));

    if (affiliateRows.length > 0) {
        const { error } = await supabase
            .from('affiliate_services')
            .upsert(affiliateRows, { onConflict: 'id' });
        if (error) throw error;
    }

    // Delete removed affiliates
    const { data: existingAffs, error: fetchAffErr } = await supabase
        .from('affiliate_services')
        .select('id');
    if (fetchAffErr) throw fetchAffErr;
    const keepAffIds = new Set(affiliateServices.map((a) => a.id));
    const removedAffIds = (existingAffs || [])
        .map((r: { id: string }) => r.id)
        .filter((id) => !keepAffIds.has(id));
    if (removedAffIds.length > 0) {
        const { error } = await supabase
            .from('affiliate_services')
            .delete()
            .in('id', removedAffIds);
        if (error) throw error;
    }
}

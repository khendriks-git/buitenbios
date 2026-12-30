export interface FilmDetails {
    year?: number;
    lang?: string;
    country?: string;
    duration?: number;
    genres?: string[];
}

export interface ProgramItem {
    date: string;
    title: string;
    imdb?: string | null;
    imdbRating?: number | null;
    description?: string;
    details?: FilmDetails;
    streamUrl?: string | null;
    streamLabel?: string;
}

export interface LanguageDetails {
    spoken: string;
    subtitles: string;
}

export interface Coords {
    latitude: number;
    longitude: number;
}

export interface EventEdition {
    year: number;
    period: string;
    months: string[];
    price: 'free' | 'paid';
    ticketPrice: string;
    startTime: string;
    languageDetails: LanguageDetails;
    description?: string;
    website?: string | null;
    ticketLink?: string | null;
    imageUrl?: string;
    imageGallery?: string[];
    program: ProgramItem[];
    extras?: string[];
}

export interface Event {
    id: string;
    title: string;
    district: string;
    location: string;
    coords: Coords;
    gmaps: string;
    description: string;
    imageUrl: string;
    imageGallery: string[];
    availableYears: number[];
    editions: Record<number, EventEdition>;
}

export interface AffiliateService {
    id: string;
    name: string;
    description: string;
    logoUrl: string;
    affiliateUrl: string;
    ctaText: string;
    badgeText?: string;
}

export interface FilterState {
    date: string;
    price: string;
    district: string;
    editionYear: number | 'all';
    searchQuery: string;
}

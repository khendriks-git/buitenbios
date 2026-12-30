import { Event, AffiliateService, FilmDetails } from '../types';

export const filmDatabase: Record<string, FilmDetails> = {
    "10 Things I Hate About You": { year: 1999, lang: "Engels", country: "VS", duration: 97, genres: ["Komedie", "Drama", "Romantiek"] },
    "7 Years in Tibet": { year: 1997, lang: "Engels", country: "VS", duration: 136, genres: ["Avontuur", "Biografie", "Drama"] },
    "A Bright Future": { year: 2025, lang: "Spaans", country: "Duitsland, Uruguay, Argentinië", duration: 98, genres: ["Sciencefiction"] },
    "A Man Called Otto": { year: 2022, lang: "Engels", country: "VS", duration: 126, genres: ["Komedie", "Drama"] },
    "A Vida Luminosa": { year: 2025, lang: "Portugees", country: "Portugal", duration: 106, genres: ["Drama"] },
    "About a Boy": { year: 2002, lang: "Engels", country: "VK", duration: 101, genres: ["Komedie", "Drama", "Romantiek"] },
    "Amélie": { year: 2001, lang: "Frans", country: "Frankrijk", duration: 122, genres: ["Komedie", "Romantiek"] },
    "Amsterdam": { year: 2022, lang: "Engels", country: "VS", duration: 134, genres: ["Komedie", "Drama", "Historie"] },
    "Anora": { year: 2024, lang: "Engels, Russisch", country: "VS", duration: 139, genres: ["Komedie", "Drama", "Romantiek"] },
    "Billy Elliot": { year: 2000, lang: "Engels", country: "VK", duration: 110, genres: ["Drama", "Muziek"] },
    "Bitter Gold": { year: 2024, lang: "Spaans", country: "Duitsland, Uruguay, Chili", duration: 83, genres: ["Neowestern", "Thriller", "Drama"] },
    "Bohemian Rhapsody": { year: 2018, lang: "Engels", country: "VK", duration: 134, genres: ["Biografie", "Drama", "Muziek"] },
    "Bridget Jones's Diary": { year: 2001, lang: "Engels", country: "VK", duration: 97, genres: ["Komedie", "Drama", "Romantiek"] },
    "Brother Verses Brother": { year: 2025, lang: "Engels", country: "VS", duration: 91, genres: ["Komedie", "Drama", "Muziek"] },
    "Caro Diario": { year: 1993, lang: "Italiaans", country: "Italië", duration: 100, genres: ["Komedie", "Drama"] },
    "Catch Me If You Can": { year: 2002, lang: "Engels", country: "VS", duration: 141, genres: ["Biografie", "Misdaad", "Drama"] },
    "Challengers": { year: 2024, lang: "Engels", country: "VS", duration: 131, genres: ["Komedie", "Drama", "Romantiek"] },
    "Dirty Dancing": { year: 1987, lang: "Engels", country: "VS", duration: 100, genres: ["Drama", "Muziek", "Romantiek"] },
    "Do the Right Thing": { year: 1989, lang: "Engels", country: "VS", duration: 120, genres: ["Komedie", "Drama"] },
    "Ex Machina": { year: 2014, lang: "Engels", country: "VK", duration: 108, genres: ["Sci-Fi", "Drama", "Thriller"] },
    "Fantastic Mr. Fox": { year: 2009, lang: "Engels", country: "VS", duration: 87, genres: ["Animatie", "Avontuur", "Komedie"] },
    "Fatma": { year: 1960, lang: "Turks", country: "Turkije", duration: 105, genres: ["Drama", "Romantiek"]},
    "Flow": { year: 2024, lang: "Geen dialoog", country: "Letland, Frankrijk, België", duration: 84, genres: ["Animatie", "Avontuur", "Familie"] },
    "Forrest Gump": { year: 1994, lang: "Engels", country: "VS", duration: 142, genres: ["Drama", "Romantiek"] },
    "Fwends": { year: 2025, lang: "Engels, Frans", country: "Australië", duration: 92, genres: ["Komedie"] },
    "Ghost In The Shell": { year: 1995, lang: "Japans", country: "Japan", duration: 83, genres: ["Animatie", "Actie", "Sci-Fi"] },
    "Gloria!": { year: 2024, lang: "Italiaans", country: "Italië", duration: 100, genres: ["Historie", "Muziek"] },
    "Grease": { year: 1978, lang: "Engels", country: "VS", duration: 110, genres: ["Musical", "Romantiek"] },
    "Green Book": { year: 2018, lang: "Engels", country: "VS", duration: 130, genres: ["Biografie", "Komedie", "Drama"] },
    "Hababam Sınıfı": { year: 1975, lang: "Turks", country: "Turkije", duration: 87, genres: ["Komedie", "Drama"] },
    "Her": { year: 2013, lang: "Engels", country: "VS", duration: 126, genres: ["Drama", "Romantiek", "Sci-Fi"] },
    "In the Heights": { year: 2021, lang: "Engels", country: "VS", duration: 143, genres: ["Drama", "Musical", "Romantiek"] },
    "Interstellar": { year: 2014, lang: "Engels", country: "VS", duration: 169, genres: ["Avontuur", "Drama", "Sci-Fi"] },
    "Into the Wild": { year: 2007, lang: "Engels", country: "VS", duration: 148, genres: ["Avontuur", "Biografie", "Drama"] },
    "Ja Zuster, Nee Zuster": { year: 2002, lang: "Nederlands", country: "Nederland", duration: 104, genres: ["Komedie", "Muzikaal"] },
    "Kabhi Khushi Kabhie Gham": { year: 2001, lang: "Hindi", country: "India", duration: 210, genres: ["Drama", "Musical", "Romantiek"] },
    "Kneecap": { year: 2024, lang: "Iers, Engels", country: "Ierland", duration: 105, genres: ["Biografie", "Komedie", "Drama"] },
    "Kontinental ’25": { year: 2025, lang: "Roemeens, Hongaars, Duits", country: "Roemenië", duration: 109, genres: ["Komedie-drama"] },
    "La Chimera": { year: 2023, lang: "Italiaans", country: "Italië", duration: 130, genres: ["Avontuur", "Komedie", "Drama"] },
    "La La Land": { year: 2016, lang: "Engels", country: "VS", duration: 128, genres: ["Komedie", "Drama", "Musical"] },
    "La vita è bella": { year: 1997, lang: "Italiaans", country: "Italië", duration: 116, genres: ["Komedie", "Drama", "Romantiek"] },
    "Lion": { year: 2016, lang: "Engels", country: "Australië", duration: 118, genres: ["Biografie", "Drama"] },
    "Life of Pi": { year: 2012, lang: "Engels", country: "VS", duration: 127, genres: ["Avontuur", "Drama", "Fantasy"] },
    "Little Miss Sunshine": { year: 2006, lang: "Engels", country: "VS", duration: 101, genres: ["Komedie", "Drama"] },
    "Lost in Translation": { year: 2003, lang: "Engels", country: "VS", duration: 102, genres: ["Komedie", "Drama"] },
    "Mamma Mia!": { year: 2008, lang: "Engels", country: "VS", duration: 108, genres: ["Komedie", "Musical", "Romantiek"] },
    "Mean Girls": { year: 2004, lang: "Engels", country: "VS", duration: 97, genres: ["Komedie"] },
    "Midnight in Paris": { year: 2011, lang: "Engels", country: "VS", duration: 94, genres: ["Komedie", "Fantasy", "Romantiek"] },
    "Mrs. Doubtfire": { year: 1993, lang: "Engels", country: "VS", duration: 125, genres: ["Komedie", "Drama", "Familie"] },
    "No Country for Old Men": { year: 2007, lang: "Engels", country: "VS", duration: 122, genres: ["Misdaad", "Drama", "Thriller"] },
    "Notting Hill": { year: 1999, lang: "Engels", country: "VK", duration: 124, genres: ["Komedie", "Drama", "Romantiek"] },
    "On the Road": { year: 2012, lang: "Engels", country: "VS", duration: 124, genres: ["Avontuur", "Drama", "Romantiek"] },
    "Paddington in Peru": { year: 2024, lang: "Engels", country: "VK", duration: 100, genres: ["Animatie", "Avontuur", "Komedie"] },
    "Perfect Days": { year: 2023, lang: "Japans", country: "Japan", duration: 125, genres: ["Drama"] },
    "Skyfall": { year: 2012, lang: "Engels", country: "VK", duration: 143, genres: ["Actie", "Avontuur", "Thriller"] },
    "Sweet Dreams": { year: 2023, lang: "Nederlands", country: "Nederland", duration: 102, genres: ["Drama"] },
    "Thank You for Banking with Us": { year: 2024, lang: "Arabisch, Engels", country: "Palestina", duration: 92, genres: ["Drama"] },
    "The Adventures of Baron Munchausen": { year: 1988, lang: "Engels", country: "VK", duration: 126, genres: ["Avontuur", "Komedie", "Fantasy"] },
    "The Baltimorons": { year: 2025, lang: "Engels", country: "VS", duration: 99, genres: ["Romantische komedie"] },
    "The Devil Wears Prada": { year: 2006, lang: "Engels", country: "VS", duration: 109, genres: ["Komedie", "Drama"] },
    "The Fish Fall in Love": { year: 2006, lang: "Perzisch", country: "Iran", duration: 95, genres: ["Drama", "Romantiek"]},
    "The Grand Budapest Hotel": { year: 2014, lang: "Engels", country: "VS", duration: 99, genres: ["Avontuur", "Komedie", "Drama"] },
    "The Life Aquatic with Steve Zissou": { year: 2004, lang: "Engels", country: "VS", duration: 119, genres: ["Avontuur", "Komedie", "Drama"] },
    "The Proposal": { year: 2009, lang: "Engels", country: "VS", duration: 108, genres: ["Komedie", "Drama", "Romantiek"] },
    "The Salt Path": { year: 2024, lang: "Engels", country: "VK", duration: 112, genres: ["Drama"]},
    "The Secret Life of Walter Mitty": { year: 2013, lang: "Engels", country: "VS", duration: 114, genres: ["Avontuur", "Komedie", "Drama"] },
    "The Terminal": { year: 2004, lang: "Engels", country: "VS", duration: 128, genres: ["Komedie", "Drama", "Romantiek"] },
    "The Terminator": { year: 1984, lang: "Engels", country: "VS", duration: 107, genres: ["Actie", "Sci-Fi"] },
    "Thelma & Louise": { year: 1991, lang: "Engels", country: "VS", duration: 130, genres: ["Avontuur", "Misdaad", "Drama"] },
    "There Will Be Blood": { year: 2007, lang: "Engels", country: "VS", duration: 158, genres: ["Drama"]},
    "Time of the Gypsies": { year: 1988, lang: "Servokroatisch", country: "Joegoslavië", duration: 142, genres: ["Komedie", "Misdaad", "Drama"]},
    "Top Gun: Maverick": { year: 2022, lang: "Engels", country: "VS", duration: 130, genres: ["Actie", "Drama"] },
    "Up": { year: 2009, lang: "Engels", country: "VS", duration: 96, genres: ["Animatie", "Avontuur", "Komedie"] },
    "Vicky Cristina Barcelona": { year: 2008, lang: "Engels", country: "VS", duration: 96, genres: ["Komedie", "Drama", "Romantiek"] },
    "What Does That Nature Say to You?": { year: 2025, lang: "Koreaans", country: "Zuid-Korea", duration: 108, genres: ["Komedie", "Drama", "Romance"] },
    "When Harry Met Sally...": { year: 1989, lang: "Engels", country: "VS", duration: 95, genres: ["Komedie", "Drama", "Romantiek"] },

    // 2026 New Premieres
    "Dune: Part Two": { year: 2024, lang: "Engels", country: "VS", duration: 166, genres: ["Sci-Fi", "Avontuur"] },
    "Past Lives": { year: 2023, lang: "Koreaans, Engels", country: "VS, Zuid-Korea", duration: 106, genres: ["Drama", "Romantiek"] },
    "Zone of Interest": { year: 2023, lang: "Duits", country: "VK, Polen", duration: 105, genres: ["Drama", "Historie"] },
    "Poor Things": { year: 2023, lang: "Engels", country: "VS, VK", duration: 141, genres: ["Komedie", "Drama", "Sci-Fi"] }
};

export const initialAffiliateServices: AffiliateService[] = [
    {
        id: "mubi",
        name: "MUBI",
        description: "Handgeplukte arthouse & cultfilms met 30 dagen gratis proefperiode.",
        logoUrl: "https://images.mubicdn.net/images/mubi-logo-web/357x140/images/mubi-logo-web.png",
        affiliateUrl: "https://mubi.com/t/buitenbios",
        ctaText: "30 Dagen Gratis Kijken",
        badgeText: "Partner Tip"
    },
    {
        id: "cineville",
        name: "Cineville",
        description: "Onbeperkt naar de mooiste filmhuizen & outdoor screenings in Amsterdam.",
        logoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Cineville_logo.svg/512px-Cineville_logo.svg.png",
        affiliateUrl: "https://www.cineville.nl/buitenbios",
        ctaText: "Pas Bestellen",
        badgeText: "Populair"
    },
    {
        id: "picl",
        name: "Picl",
        description: "Bekijk de nieuwste filmhuisfilms direct vanuit je luie stoel.",
        logoUrl: "https://www.beeldengeluid.nl/medias/beeldengeluid/style/assets/images/partners/picl.png",
        affiliateUrl: "https://picl.nl/",
        ctaText: "Bekijk Film-aanbod"
    },
    {
        id: "cinetree",
        name: "Cinetree",
        description: "Kwaliteitsfilms met inspirerende inleidingen en verhalen.",
        logoUrl: "https://www.cinetree.nl/images/cinetree-logo-web-black.svg",
        affiliateUrl: "https://www.cinetree.nl/",
        ctaText: "Probeer Cinetree"
    },
    {
        id: "mejane",
        name: "MeJane",
        description: "Huur direct de beste blockbusters en klassiekers online.",
        logoUrl: "https://www.mejane.com/static/assets/img/mejane-logo.svg",
        affiliateUrl: "https://www.mejane.com/",
        ctaText: "Direct Huren"
    },
    {
        id: "cinemember",
        name: "CineMember",
        description: "Duizenden kwaliteitsfilms onbeperkt streamen op elk apparaat.",
        logoUrl: "https://www.cinemember.nl/logo.svg",
        affiliateUrl: "https://www.cinemember.nl/",
        ctaText: "Start Proefmaand"
    }
];

export const initialEvents: Event[] = [
    {
        id: "hart-museum",
        title: "Movies at H'ART Museum",
        district: "Centrum",
        location: "Binnentuin H'ART Museum, Nieuwe Keizersgracht 1, Amsterdam",
        coords: { latitude: 52.3639, longitude: 4.9022 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=H'ART+Museum+Amsterdam",
        description: "De grootste openluchtbioscoop van Amsterdam, gesitueerd in de majestueuze en sfeervolle binnentuin van het H'ART Museum. De sfeer is romantisch en stijlvol, perfect voor een avond wegdromen bij geliefde filmklassiekers. Elke voorstelling begint met een legendarische filmquiz en een korte inleiding.",
        imageUrl: "https://www.hartmuseum.nl/wp-content/uploads/2024/05/Movies-2023-768x511.jpg",
        imageGallery: [
            "https://www.hartmuseum.nl/wp-content/uploads/2024/05/Bora-bora-productions-Movies-at-the-Hermitage-3-1024x683.jpg",
            "https://www.hartmuseum.nl/wp-content/uploads/2024/05/Bora-bora-productions-Movies-at-the-Hermitage-2-768x512.jpg",
            "https://www.hartmuseum.nl/wp-content/uploads/2024/05/Bora-bora-productions-Movies-at-the-Hermitage-768x512.jpg"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "5 - 27 augustus 2026",
                months: ["august"],
                price: "paid",
                ticketPrice: "€15 - €18",
                startTime: "21:00",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands" },
                website: "https://www.hartmuseum.nl/activiteiten/movies-hart-museum/",
                ticketLink: "https://www.moviesathartmuseum.nl/tickets/",
                imageUrl: "https://www.hartmuseum.nl/wp-content/uploads/2024/05/Movies-2023-768x511.jpg",
                program: [
                    { date: "5 aug", title: "Dune: Part Two", imdb: "tt15239678", details: filmDatabase["Dune: Part Two"] },
                    { date: "6 aug", title: "Past Lives", imdb: "tt13238346", details: filmDatabase["Past Lives"] },
                    { date: "7 aug", title: "Challengers", imdb: "tt16426418", details: filmDatabase["Challengers"] },
                    { date: "8 aug", title: "10 Things I Hate About You", imdb: "tt0147800", details: filmDatabase["10 Things I Hate About You"] },
                    { date: "12 aug", title: "Perfect Days", imdb: "tt27503384", details: filmDatabase["Perfect Days"] },
                    { date: "15 aug", title: "Amélie", imdb: "tt0211915", details: filmDatabase["Amélie"] },
                    { date: "20 aug", title: "La La Land", imdb: "tt3783958", details: filmDatabase["La La Land"] },
                    { date: "27 aug", title: "Interstellar", imdb: "tt0816692", details: filmDatabase["Interstellar"] }
                ],
                extras: ["Inclusief live filmquiz vooraf", "Bij regen worden er poncho's en warme deken-opties uitgedeeld."]
            },
            2025: {
                year: 2025,
                period: "6 - 26 augustus 2025",
                months: ["august"],
                price: "paid",
                ticketPrice: "€14 - €17",
                startTime: "21:00",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands" },
                website: "https://www.hartmuseum.nl/activiteiten/movies-hart-museum/",
                ticketLink: "https://www.moviesathartmuseum.nl/tickets/",
                program: [
                    { date: "6 aug", title: "Vicky Cristina Barcelona", imdb: "tt0497465", details: filmDatabase["Vicky Cristina Barcelona"] },
                    { date: "7 aug", title: "Fantastic Mr. Fox", imdb: "tt0432283", details: filmDatabase["Fantastic Mr. Fox"] },
                    { date: "8 aug", title: "10 Things I Hate About You", imdb: "tt0147800", details: filmDatabase["10 Things I Hate About You"] },
                    { date: "9 aug", title: "Kneecap", imdb: "tt27552979", details: filmDatabase["Kneecap"] },
                    { date: "10 aug", title: "Lost in Translation", imdb: "tt0335266", details: filmDatabase["Lost in Translation"] },
                    { date: "11 aug", title: "On the Road", imdb: "tt0337692", details: filmDatabase["On the Road"] },
                    { date: "13 aug", title: "Up", imdb: "tt1049413", details: filmDatabase["Up"] },
                    { date: "14 aug", title: "Dirty Dancing", imdb: "tt0092890", details: filmDatabase["Dirty Dancing"] },
                    { date: "15 aug", title: "Ja Zuster, Nee Zuster", imdb: "tt0309725", details: filmDatabase["Ja Zuster, Nee Zuster"] },
                    { date: "16 aug", title: "Challengers", imdb: "tt16426418", details: filmDatabase["Challengers"] },
                    { date: "17 aug", title: "Perfect Days", imdb: "tt27503384", details: filmDatabase["Perfect Days"] },
                    { date: "18 aug", title: "7 Years in Tibet", imdb: "tt0120102", details: filmDatabase["7 Years in Tibet"] },
                    { date: "20 aug", title: "Do the Right Thing", imdb: "tt0097216", details: filmDatabase["Do the Right Thing"] },
                    { date: "21 aug", title: "No Country for Old Men", imdb: "tt0477348", details: filmDatabase["No Country for Old Men"] },
                    { date: "22 aug", title: "The Secret Life of Walter Mitty", imdb: "tt0359950", details: filmDatabase["The Secret Life of Walter Mitty"] },
                    { date: "23 aug", title: "Top Gun: Maverick", imdb: "tt1745960", details: filmDatabase["Top Gun: Maverick"] },
                    { date: "25 aug", title: "Into the Wild", imdb: "tt0758758", details: filmDatabase["Into the Wild"] },
                    { date: "26 aug", title: "Thelma & Louise", imdb: "tt0103074", details: filmDatabase["Thelma & Louise"] }
                ],
                extras: ["Bij regen worden er poncho's uitgedeeld.", "Art Movie Mondays hadden een speciale focus op kunstfilms."]
            }
        }
    },
    {
        id: "pluk-de-nacht",
        title: "Pluk de Nacht",
        district: "Centrum",
        location: "Het Stenen Hoofd, Westerdoksdijk, Amsterdam",
        coords: { latitude: 52.3890, longitude: 4.8910 },
        gmaps: "https://maps.app.goo.gl/74xQ2b4u9kjDg9D59",
        description: "Het belangrijkste onafhankelijke openluchtfilmfestival van Nederland op een rauwe, industriële stadspier aan het IJ. De programmering is tegendraads en richt zich op films (speelfilms, docu's, shorts) die de reguliere bioscoop vaak niet halen.",
        imageUrl: "https://plukdenacht.nl/wp-content/uploads/2023/09/Pluk-de-Nacht-2023-79981-1-scaled.jpg",
        imageGallery: [
            "https://image.parool.nl/220058609/width/1280/pluk-de-nacht-bij-het-stenen-hoofd-in-west",
            "https://plukdenacht.nl/wp-content/uploads/2023/09/Pluk-de-Nacht-2023-1362-1-1024x768.jpg",
            "https://plukdenacht.nl/wp-content/uploads/2023/08/everbruggen_20230826_web_25-1024x683.jpg"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "19 - 29 augustus 2026",
                months: ["august"],
                price: "paid",
                ticketPrice: "€12 (strandstoel)",
                startTime: "21:30",
                languageDetails: { spoken: "Divers (meestal Engels)", subtitles: "Engels" },
                website: "https://plukdenacht.nl/",
                ticketLink: "https://plukdenacht.nl/",
                program: [
                    { date: "19 aug", title: "Poor Things", imdb: "tt14230458", details: filmDatabase["Poor Things"] },
                    { date: "20 aug", title: "Zone of Interest", imdb: "tt7160372", details: filmDatabase["Zone of Interest"] },
                    { date: "21 aug", title: "Flow", imdb: "tt22513420", details: filmDatabase["Flow"] },
                    { date: "22 aug", title: "Kneecap", imdb: "tt27552979", details: filmDatabase["Kneecap"] },
                    { date: "23 aug (14:00)", title: "Pluk MINI 2026", description: "Kinderprogramma met animaties & kinderdisco." },
                    { date: "25 aug", title: "A Bright Future", imdb: "tt27989338", details: filmDatabase["A Bright Future"] },
                    { date: "28 aug", title: "Pluk Shorts Marathon 2026", description: "Selectie van de beste internationale korte films." }
                ],
                extras: ["Terrein gratis toegankelijk, ticket vereist voor gereserveerde strandstoel.", "Stille Nachtclub & DJ-sets na afloop van de film."]
            },
            2025: {
                year: 2025,
                period: "20 - 30 augustus 2025",
                months: ["august"],
                price: "paid",
                ticketPrice: "€11 (stoel)",
                startTime: "21:30",
                languageDetails: { spoken: "Divers (meestal Engels)", subtitles: "Engels" },
                website: "https://plukdenacht.nl/",
                ticketLink: "https://plukdenacht.nl/",
                program: [
                    { date: "20 aug (13:00)", title: "Randprogramma: Intocht Sail", description: "Vanwege Sail gaan we vandaag eerder open, en je kunt ’s middags al een strandstoel huren om van de bootjes te genieten." },
                    { date: "20 aug (21:30)", title: "Short: Candy Bar", description: "In de bioscoop krijgt een man van een meisje te horen dat hij op haar vader lijkt." },
                    { date: "20 aug (21:30)", title: "A Bright Future", imdb: "tt27989338", details: filmDatabase["A Bright Future"] },
                    { date: "21 aug", title: "What Does That Nature Say to You?", imdb: "tt32039328", details: filmDatabase["What Does That Nature Say to You?"] },
                    { date: "22 aug (19:15)", title: "Binnenfilm: Life of Pi", imdb: "tt0454876", details: filmDatabase["Life of Pi"] },
                    { date: "22 aug", title: "100 Litres of Gold", imdb: "tt31355431" },
                    { date: "23 aug (19:15)", title: "Binnenfilm: The Life Aquatic with Steve Zissou", imdb: "tt0362270", details: filmDatabase["The Life Aquatic with Steve Zissou"] },
                    { date: "23 aug", title: "Brother Verses Brother", imdb: "tt27534531", details: filmDatabase["Brother Verses Brother"] },
                    { date: "24 aug (14:00)", title: "Pluk MINI (kindereditie)", description: "Een paradijs voor kleine avonturiers met Popeye op het grote doek, bootjes bouwen en de legendarische Pluk MINI disco." },
                    { date: "24 aug", title: "Kontinental ’25", imdb: "tt31840813", details: filmDatabase["Kontinental ’25"] },
                    { date: "25 aug", title: "Bitter Gold", imdb: "tt29524741", details: filmDatabase["Bitter Gold"] },
                    { date: "26 aug", title: "A Vida Luminosa", imdb: "tt31835331", details: filmDatabase["A Vida Luminosa"] },
                    { date: "27 aug", title: "Thank You for Banking with Us", imdb: "tt28424264", details: filmDatabase["Thank You for Banking with Us"] },
                    { date: "28 aug", title: "Shorts Night!", description: "Een avondvullend programma met korte films over het menselijk lichaam en alles wat daarbij komt kijken." },
                    { date: "29 aug (19:15)", title: "Binnenfilm: Billy Elliot", imdb: "tt0249462", details: filmDatabase["Billy Elliot"] },
                    { date: "29 aug", title: "The Baltimorons", imdb: "tt31128189", details: filmDatabase["The Baltimorons"] },
                    { date: "30 aug (19:15)", title: "Binnenfilm: Little Miss Sunshine", imdb: "tt0449059", details: filmDatabase["Little Miss Sunshine"] },
                    { date: "30 aug", title: "Fwends", imdb: "tt32319086", details: filmDatabase["Fwends"] }
                ],
                extras: ["Terrein is gratis toegankelijk, je betaalt voor een strandstoel.", "Na de film is er 'De Stille Nachtclub' om te dansen."]
            }
        }
    },
    {
        id: "west-beach",
        title: "West Beach Film Festival",
        district: "Nieuw-West",
        location: "Buurtwerkplaats Noorderhof, Sloterplas",
        coords: { latitude: 52.3687, longitude: 4.8037 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Buurtwerkplaats+Noorderhof+Sloterplas",
        description: "Een gratis, vijfdaags evenement aan de oevers van de Sloterplas. Meer dan alleen film; een viering van de buurt met muziek, kunst, workshops en gezamenlijke maaltijden.",
        imageUrl: "https://storage.pubble.nl/648e3015/content/2022/6/183dbfe6-97fa-4cff-8169-ff4e358cf8d6_thumb1920.jpg",
        imageGallery: [
            "https://app.thefeedfactory.nl/api/assets/6878c7f77c674714bad23b56/west_beach_film_festival.jpg",
            "https://app.thefeedfactory.nl/api/assets/65aa91c28a54014acca58517/Ontwerp_zonder_titel.jpg",
            "https://image.parool.nl/221621106/width/1280/west-beach-film-festival-in-nieuw-west"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "16 - 20 september 2026",
                months: ["september"],
                price: "free",
                ticketPrice: "Gratis",
                startTime: "20:30",
                languageDetails: { spoken: "Nederlands/Engels", subtitles: "Nederlands/Engels" },
                website: "https://westbeachfilmfestival.com/",
                ticketLink: null,
                program: [
                    { date: "16 sep", title: "Past Lives", imdb: "tt13238346", details: filmDatabase["Past Lives"] },
                    { date: "17 sep", title: "Anora", imdb: "tt29298482", details: filmDatabase["Anora"] },
                    { date: "18 sep", title: "Top Gun: Maverick", imdb: "tt1745960", details: filmDatabase["Top Gun: Maverick"] },
                    { date: "19 sep", title: "Flow", imdb: "tt22513420", details: filmDatabase["Flow"] },
                    { date: "20 sep", title: "Buurtfeest & Slotfilm", description: "Live muziek, barbecue en verrassingsslotfilm." }
                ],
                extras: ["Volledig gratis toegang (pay-as-you-like)", "Lokale horeca & buurtmaaltijden."]
            },
            2025: {
                year: 2025,
                period: "17 - 21 september 2025",
                months: ["september"],
                price: "free",
                ticketPrice: "Gratis",
                startTime: "20:30",
                languageDetails: { spoken: "Nederlands/Engels", subtitles: "Nederlands/Engels" },
                website: "https://westbeachfilmfestival.com/",
                ticketLink: null,
                program: [
                    { date: "17 sep", title: "Anora", imdb: "tt29298482", details: filmDatabase["Anora"] },
                    { date: "18 sep", title: "Sweet Dreams", imdb: "tt21223406", details: filmDatabase["Sweet Dreams"] },
                    { date: "19 sep", title: "Skyfall", imdb: "tt1074638", details: filmDatabase["Skyfall"] },
                    { date: "20 sep", title: "Paddington in Peru", imdb: "tt2262245", details: filmDatabase["Paddington in Peru"] },
                    { date: "21 sep", title: "Time of the Gypsies", imdb: "tt0097223", details: filmDatabase["Time of the Gypsies"] }
                ],
                extras: ["Toegang is gratis (pay-as-you-like).", "Thema voor 2025 was 'HABITAT'."]
            }
        }
    },
    {
        id: "cinetree",
        title: "Cinetree Forest Film Festival",
        district: "Zuid",
        location: "Amsterdamse Bostheater, Amsterdamse Bos",
        coords: { latitude: 52.3297, longitude: 4.8385 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Amsterdamse+Bostheater",
        description: "Een magische filmervaring in het Amsterdamse Bostheater. Het festival combineert filmvertoningen onder de sterrenhemel met muziek, poëzie en inleidingen van experts voor een diepere beleving.",
        imageUrl: "https://media.iamsterdam.com/w_907,h_514/1xdpg3tii444-cinetree-forest-film-festival.webp",
        imageGallery: [
            "https://media.iamsterdam.com/w_907,h_514/4644yllu7ljt-cinetree-forest-film-festival1.webp",
            "https://media.iamsterdam.com/w_907,h_514/4tbr3ce4udax-cinetree-forest-film-festival.webp",
            "https://image.parool.nl/206989192/width/2480/dit-weekend-vindt-het-forest-film-festival-plaats"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "13 - 16 augustus 2026",
                months: ["august"],
                price: "paid",
                ticketPrice: "€16",
                startTime: "21:00",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands" },
                website: "https://bostheater.nl/ons-programma/cinetree/",
                ticketLink: "https://bostheater.nl/ons-programma/cinetree/",
                program: [
                    { date: "13 aug", title: "Past Lives", imdb: "tt13238346", details: filmDatabase["Past Lives"] },
                    { date: "14 aug", title: "Perfect Days", imdb: "tt27503384", details: filmDatabase["Perfect Days"] },
                    { date: "15 aug", title: "The Salt Path", imdb: "tt13632948", details: filmDatabase["The Salt Path"] },
                    { date: "16 aug", title: "Cinetree Dog Night 2026", description: "Vrijdagavond bosbios waar honden hartelijk welkom zijn!" }
                ],
                extras: ["Muzikaal voorprogramma in de bosarena", "Speciale Dog Night editie."]
            },
            2025: {
                year: 2025,
                period: "14 - 17 augustus 2025",
                months: ["august"],
                price: "paid",
                ticketPrice: "€15",
                startTime: "21:00",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands" },
                website: "https://bostheater.nl/ons-programma/cinetree/",
                ticketLink: "https://bostheater.nl/ons-programma/cinetree/",
                program: [
                    { date: "14 aug", title: "The Salt Path", imdb: "tt13632948", details: filmDatabase["The Salt Path"] },
                    { date: "15 aug", title: "Do the Right Thing", imdb: "tt0097216", details: filmDatabase["Do the Right Thing"] },
                    { date: "16 aug", title: "Lion", imdb: "tt3741834", details: filmDatabase["Lion"] },
                    { date: "17 aug", title: "Flow", imdb: "tt22513420", details: filmDatabase["Flow"] }
                ],
                extras: ["Op 17 augustus was de 'Cinetree Dog Night', honden waren welkom!"]
            }
        }
    },
    {
        id: "pllek",
        title: "Films with a View bij Pllek",
        district: "Noord",
        location: "Pllek, NDSM-werf, Amsterdam",
        coords: { latitude: 52.3992, longitude: 4.8931 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Pllek+Amsterdam",
        description: "Elke dinsdagavond transformeert het stadsstrand aan de NDSM-werf in een bioscoop met een adembenemend uitzicht op de skyline. Geniet met je voeten in het zand en een koptelefoon op van diverse films.",
        imageUrl: "https://media.iamsterdam.com/w_907,h_514/71760w5du15s-pllek-8.webp",
        imageGallery: [
            "https://outdoorcinema.nl/wp-content/uploads/2024/04/LOOK-OUT-3-9-van-95-e1689325680338-2-e1713877945687.jpg",
            "https://image.volkskrant.nl/109924345/feature-crop/1200/1200/lekker-chillen-en-genieten-van-een-filmpje-bij-pllek"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "Elke dinsdag (juni t/m september 2026)",
                months: ["june", "july", "august", "september"],
                price: "paid",
                ticketPrice: "€11",
                startTime: "22:00",
                languageDetails: { spoken: "Engels", subtitles: "Geen (draadloze koptelefoon)" },
                website: "https://pllek.nl/films-with-a-view/",
                ticketLink: "https://pllek.nl/agenda/",
                program: [
                    { date: "4 aug", title: "Amélie", imdb: "tt0211915", details: filmDatabase["Amélie"] },
                    { date: "11 aug", title: "La Chimera", imdb: "tt14561712", details: filmDatabase["La Chimera"] },
                    { date: "18 aug", title: "Challengers", imdb: "tt16426418", details: filmDatabase["Challengers"] },
                    { date: "25 aug", title: "There Will Be Blood", imdb: "tt0469494", details: filmDatabase["There Will Be Blood"] }
                ],
                extras: ["Vertoning afhankelijk van het weer (update rond 13:00 op de dag zelf)."]
            },
            2025: {
                year: 2025,
                period: "Elke dinsdag t/m september 2025",
                months: ["august", "september"],
                price: "paid",
                ticketPrice: "€10",
                startTime: "22:00",
                languageDetails: { spoken: "Engels", subtitles: "Geen (koptelefoon)" },
                website: "https://pllek.nl/films-with-a-view/",
                ticketLink: "https://pllek.nl/agenda/",
                program: [
                    { date: "5 aug", title: "The Adventures of Baron Munchausen", imdb: "tt0096764", details: filmDatabase["The Adventures of Baron Munchausen"] },
                    { date: "12 aug", title: "La Chimera", imdb: "tt14561712", details: filmDatabase["La Chimera"] },
                    { date: "19 aug", title: "Amsterdam", imdb: "tt10304142", details: filmDatabase["Amsterdam"] },
                    { date: "26 aug", title: "There Will Be Blood", imdb: "tt0469494", details: filmDatabase["There Will Be Blood"] }
                ],
                extras: ["Vertoning was afhankelijk van het weer."]
            }
        }
    },
    {
        id: "bijlmerbios",
        title: "Bijlmerbios Openluchtbios",
        district: "Zuidoost",
        location: "Diverse locaties in Amsterdam Zuidoost",
        coords: { latitude: 52.3198, longitude: 4.9609 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=metrostation+Kraaiennest+amsterdam",
        description: "Een unieke, gratis filmervaring op kenmerkende locaties in Amsterdam Zuidoost. De filmvertoningen worden omlijst door evenementen die de hele dag duren, zoals een Skate Board Jam en een Street Art Jam.",
        imageUrl: "https://app.thefeedfactory.nl/api/assets/665d8a955fbf84055a63e343/Bijlmerbios_2-__Hans_Mooren-Uitkrant.webp",
        imageGallery: [
            "https://www.amsterdamsfondsvoordekunst.nl/site/assets/files/11155/bijlmerbios.1280x0.jpg",
            "https://bijlmerbios.com/wp-content/uploads/2019/07/Bijlmerbios-2017-4-%C2%A9-Bas-Bakkenes.jpg"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "21, 22 aug & 12 sep 2026",
                months: ["august", "september"],
                price: "free",
                ticketPrice: "Gratis",
                startTime: "21:00",
                languageDetails: { spoken: "Nederlands/Engels", subtitles: "Nederlands/Engels" },
                website: "https://bijlmerbios.com/openluchtbios/",
                ticketLink: null,
                program: [
                    { date: "21 aug", title: "In the Heights", imdb: "tt1319627", details: filmDatabase["In the Heights"] },
                    { date: "22 aug", title: "Street Art Jam & Skate Movie", description: "Buitenfilm vergezeld van live graffiti & skatesessies." },
                    { date: "12 sep", title: "Kneecap", imdb: "tt27552979", details: filmDatabase["Kneecap"] }
                ],
                extras: ["100% gratis toegang.", "Buitenpodium & street food kraampjes."]
            },
            2025: {
                year: 2025,
                period: "22, 23 aug & 13 sep 2025",
                months: ["august", "september"],
                price: "free",
                ticketPrice: "Gratis",
                startTime: "21:00",
                languageDetails: { spoken: "Nederlands/Engels", subtitles: "Nederlands/Engels" },
                website: "https://bijlmerbios.com/openluchtbios/",
                ticketLink: null,
                program: [
                    { date: "22 aug", title: "One of Them Days", imdb: null },
                    { date: "23 aug", title: "Straatcoaches vs Aliens", imdb: null },
                    { date: "13 sep", title: "In the Heights", imdb: "tt1319627", details: filmDatabase["In the Heights"] }
                ],
                extras: ["Volledig gratis toegankelijk met Skate Board Jam & Street Art Jam."]
            }
        }
    },
    {
        id: "nemo",
        title: "NEMO Film op het Dak",
        district: "Centrum",
        location: "Dakterras NEMO, Oosterdok 2, Amsterdam",
        coords: { latitude: 52.3745, longitude: 4.9123 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=NEMO+Science+Museum+Amsterdam",
        description: "Het vernieuwde dakterras van NEMO, ontworpen als een Italiaanse 'piazza', vormt het decor voor een speciaal filmweekend met spectaculair uitzicht over de historische binnenstad van Amsterdam.",
        imageUrl: "https://cdn.sanity.io/images/49fr30wg/production/202a13df90aea98eeb3af744e79b2bf2227c6c2c-5657x3771.jpg?rect=0,295,5657,3182&w=1920&h=1080&fit=crop&auto=format",
        imageGallery: [
            "https://image.parool.nl/234690342/width/1280/films-op-het-dak-bij-nemo-in-centrum",
            "https://www.amsterdamsdagblad.nl/image/55574_107098_1200_1200.webp"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "27 - 29 augustus 2026",
                months: ["august"],
                price: "paid",
                ticketPrice: "€16",
                startTime: "21:00",
                languageDetails: { spoken: "Italiaans/Engels", subtitles: "Engels" },
                website: "https://www.nemosciencemuseum.nl/",
                ticketLink: "https://www.nemosciencemuseum.nl/",
                program: [
                    { date: "27 aug", title: "La vita è bella", imdb: "tt0118799", details: filmDatabase["La vita è bella"] },
                    { date: "28 aug", title: "La Chimera", imdb: "tt14561712", details: filmDatabase["La Chimera"] },
                    { date: "29 aug", title: "Gloria!", imdb: "tt29003323", details: filmDatabase["Gloria!"] }
                ],
                extras: ["Panoramisch uitzicht over het Oosterdok.", "Spaghetti & Aperitivo bar op het dakterras."]
            },
            2025: {
                year: 2025,
                period: "28 - 30 augustus 2025",
                months: ["august"],
                price: "paid",
                ticketPrice: "€15",
                startTime: "21:00",
                languageDetails: { spoken: "Italiaans", subtitles: "Engels" },
                website: "https://www.nemosciencemuseum.nl/",
                ticketLink: "https://www.nemosciencemuseum.nl/",
                program: [
                    { date: "28 aug", title: "La vita è bella", imdb: "tt0118799", details: filmDatabase["La vita è bella"] },
                    { date: "29 aug", title: "Caro Diario", imdb: "tt0109382", details: filmDatabase["Caro Diario"] },
                    { date: "30 aug", title: "Gloria!", imdb: "tt29003323", details: filmDatabase["Gloria!"] }
                ],
                extras: ["Italiaanse filmklassiekers op het NEMO Zomerdak."]
            }
        }
    },
    {
        id: "secret-garden",
        title: "Secret Garden Cinema",
        district: "Nieuw-West",
        location: "Binnentuin Cinema de Vlugt, Amsterdam",
        coords: { latitude: 52.3792, longitude: 4.8329 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Cinema+de+Vlugt+Amsterdam",
        description: "Een intieme openluchtbioscoop in de binnentuin van Cinema De Vlugt. Het programma richt zich op klassiekers uit Turkije, Iran, Egypte en Bollywood, wat een unieke kijkervaring biedt.",
        imageUrl: "https://app.thefeedfactory.nl/api/assets/68626776df6f7f1272a67ec0/SC_CDV_2.webp",
        imageGallery: [],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "Nog te bevestigen",
                months: ["august", "september"],
                price: "paid",
                ticketPrice: "Nog te bevestigen",
                startTime: "21:00",
                languageDetails: { spoken: "Divers", subtitles: "Engels" },
                website: "https://www.cinemadevlugt.nl/secretgardencinema/",
                ticketLink: "https://www.cinemadevlugt.nl/secretgardencinema/",
                program: [
                    { date: "Nog te bevestigen", title: "Programma 2026 wordt later aangekondigd", description: "Bekijk de tab 2025 om de vorige editie terug te zien." }
                ],
                extras: ["Richt zich specifiek op wereldcinema voor een unieke culturele ervaring."]
            },
            2025: {
                year: 2025,
                period: "22 aug - 13 sep 2025",
                months: ["august", "september"],
                price: "paid",
                ticketPrice: "€12.50",
                startTime: "21:00",
                languageDetails: { spoken: "Divers", subtitles: "Engels" },
                website: "https://www.cinemadevlugt.nl/secretgardencinema/",
                ticketLink: "https://www.cinemadevlugt.nl/secretgardencinema/",
                program: [
                    { date: "22 aug", title: "Kabhi Khushi Kabhie Gham", imdb: "tt0248126", details: filmDatabase["Kabhi Khushi Kabhie Gham"] },
                    { date: "23 aug", title: "The Fish Fall in Love", imdb: "tt0467597", details: filmDatabase["The Fish Fall in Love"] },
                    { date: "29 aug", title: "Fatma", imdb: "tt0052806", details: filmDatabase["Fatma"] },
                    { date: "30 aug", title: "Hababam Sınıfı", imdb: "tt0252487", details: filmDatabase["Hababam Sınıfı"] }
                ],
                extras: ["Richt zich specifiek op wereldcinema voor een unieke culturele ervaring."]
            }
        }
    },
    {
        id: "cityscape-arena",
        title: "Cityscape Cinema @ Hotel Arena",
        district: "Oost",
        location: "Hotel Arena, 's-Gravesandestraat 55, Amsterdam",
        coords: { latitude: 52.3620, longitude: 4.9155 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Hotel+Arena+Amsterdam",
        description: "Films op een unieke daklocatie met comfortabele zitplaatsen. Het programma omvat publieksfavorieten zoals romantische komedies, Disney, actie en sciencefiction.",
        imageUrl: "https://media.iamsterdam.com/w_907,h_514/6ed3afnxw1c5-untitled-design-3.webp",
        imageGallery: [
            "https://cdn.prod.website-files.com/6572d6e8f828190dadefbcac/657322ac54a49db42228f80b_rooftop-movie-nights.webp",
            "https://hotelarena.nl/wp-content/uploads/Rooftop-Movie-Nights-Hotel-Arena-99-1200x1800.jpg"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "Nog te bevestigen",
                months: ["august"],
                price: "paid",
                ticketPrice: "Nog te bevestigen",
                startTime: "21:00 / 21:30",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands (indien aangegeven)" },
                website: "https://cityscapecinema.com/",
                ticketLink: "https://shop.ticketapp.com/hggzc",
                program: [
                    { date: "Nog te bevestigen", title: "Programma 2026 wordt later aangekondigd", description: "Bekijk de tab 2025 om de vorige editie terug te zien." }
                ],
                extras: ["Bekijk de officiële website voor actuele data en ticketprijzen."]
            },
            2025: {
                year: 2025,
                period: "5 - 22 augustus 2025",
                months: ["august"],
                price: "paid",
                ticketPrice: "€18.50",
                startTime: "21:00 / 21:30",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands (indien aangegeven)" },
                website: "https://cityscapecinema.com/",
                ticketLink: "https://shop.ticketapp.com/hggzc",
                program: [
                    { date: "5 aug", title: "A Man Called Otto", imdb: "tt7405458", details: filmDatabase["A Man Called Otto"] },
                    { date: "6 aug", title: "About a Boy", imdb: "tt0276751", details: filmDatabase["About a Boy"] },
                    { date: "7 aug", title: "The Devil Wears Prada", imdb: "tt0458352", details: filmDatabase["The Devil Wears Prada"] },
                    { date: "8 aug", title: "Notting Hill", imdb: "tt0125439", details: filmDatabase["Notting Hill"] },
                    { date: "9 aug", title: "La La Land", imdb: "tt3783958", details: filmDatabase["La La Land"] },
                    { date: "10 aug", title: "Amélie", imdb: "tt0211915", details: filmDatabase["Amélie"] },
                    { date: "11 aug", title: "Notting Hill", imdb: "tt0125439", details: filmDatabase["Notting Hill"] },
                    { date: "13 aug", title: "The Terminal", imdb: "tt0362227", details: filmDatabase["The Terminal"] },
                    { date: "14 aug", title: "Bohemian Rhapsody", imdb: "tt1727824", details: filmDatabase["Bohemian Rhapsody"] },
                    { date: "15 aug", title: "Catch Me If You Can", imdb: "tt0264464", details: filmDatabase["Catch Me If You Can"] },
                    { date: "16 aug", title: "The Proposal", imdb: "tt1041829", details: filmDatabase["The Proposal"] },
                    { date: "17 aug", title: "Mrs. Doubtfire", imdb: "tt0107614", details: filmDatabase["Mrs. Doubtfire"] },
                    { date: "18 aug", title: "Midnight in Paris", imdb: "tt1605783", details: filmDatabase["Midnight in Paris"] },
                    { date: "19 aug", title: "The Grand Budapest Hotel", imdb: "tt2278388", details: filmDatabase["The Grand Budapest Hotel"] },
                    { date: "20 aug", title: "Life of Pi", imdb: "tt0454876", details: filmDatabase["Life of Pi"] },
                    { date: "21 aug", title: "Green Book", imdb: "tt6966692", details: filmDatabase["Green Book"] },
                    { date: "22 aug", title: "Mamma Mia!", imdb: "tt0795421", details: filmDatabase["Mamma Mia!"] }
                ],
                extras: ["Ticketprijs was €17.50 excl. €1.00 service fee.", "Starttijd was 21:30 t/m 17 aug, daarna 21:00."]
            }
        }
    },
    {
        id: "cityscape-leonardo",
        title: "Cityscape Cinema @ Leonardo Rooftop",
        district: "Nieuw-West",
        location: "Leonardo Hotel Rembrandtpark, Staalmeesterslaan 410, Amsterdam",
        coords: { latitude: 52.3615, longitude: 4.8425 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Leonardo+Hotel+Rembrandtpark",
        description: "Films op een unieke daklocatie met comfortabele zitplaatsen en een prachtig uitzicht over de stad. Het programma omvat publieksfavorieten zoals romantische komedies, Disney, actie en sciencefiction.",
        imageUrl: "https://vanduijnenhoreca.nl/wp-content/uploads/sites/2/2021/11/Floor17-rooftop-Amsterdam-e1714130528370.jpg",
        imageGallery: [
            "https://vanduijnenhoreca.nl/wp-content/uploads/sites/2/2021/11/Floor17-rooftop-Amsterdam-e1714130528370.jpg",
            "https://www.yourlittleblackbook.me/wp-content/uploads/2017/08/openlucht-bioscopen-amsterdam-rooftop.jpg"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "Nog te bevestigen",
                months: ["august"],
                price: "paid",
                ticketPrice: "Nog te bevestigen",
                startTime: "21:00",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands (indien aangegeven)" },
                website: "https://cityscapecinema.com/",
                ticketLink: "https://shop.ticketapp.com/hggzc",
                program: [
                    { date: "Nog te bevestigen", title: "Programma 2026 wordt later aangekondigd", description: "Bekijk de tab 2025 om de vorige editie terug te zien." }
                ],
                extras: ["Bekijk de officiële website voor actuele data en ticketprijzen."]
            },
            2025: {
                year: 2025,
                period: "18 - 24 augustus 2025",
                months: ["august"],
                price: "paid",
                ticketPrice: "€18.50",
                startTime: "21:00",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands (indien aangegeven)" },
                website: "https://cityscapecinema.com/",
                ticketLink: "https://shop.ticketapp.com/hggzc",
                program: [
                    { date: "18 aug", title: "Grease", imdb: "tt0077631", details: filmDatabase["Grease"] },
                    { date: "19 aug", title: "Life of Pi", imdb: "tt0454876", details: filmDatabase["Life of Pi"] },
                    { date: "20 aug", title: "Midnight in Paris", imdb: "tt1605783", details: filmDatabase["Midnight in Paris"] },
                    { date: "21 aug", title: "Interstellar", imdb: "tt0816692", details: filmDatabase["Interstellar"] },
                    { date: "22 aug", title: "Mean Girls", imdb: "tt0377092", details: filmDatabase["Mean Girls"] },
                    { date: "23 aug", title: "Forrest Gump", imdb: "tt0109830", details: filmDatabase["Forrest Gump"] },
                    { date: "24 aug", title: "Bridget Jones's Diary", imdb: "tt0243155", details: filmDatabase["Bridget Jones's Diary"] }
                ],
                extras: ["Ticketprijs was €17.50 excl. €1.00 service fee."]
            }
        }
    },
    {
        id: "sunsets-eye",
        title: "Sunsets at EYE",
        district: "Noord",
        location: "Park naast het EYE Filmmuseum, IJpromenade 1, Amsterdam",
        coords: { latitude: 52.3847, longitude: 4.9016 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=EYE+Filmmuseum+Amsterdam",
        description: "Geniet van filmklassiekers en nieuwe ontdekkingen op een groot scherm in het park naast het iconische EYE Filmmuseum, met uitzicht op het IJ. Een perfecte zomeravond met vrienden.",
        imageUrl: "https://app.thefeedfactory.nl/api/assets/668fa028309aba0f1761b5d5/Sunsets_2023_credits_Jordi_Wallenburg__34_.jpg",
        imageGallery: [
            "https://assets.eyefilm.nl/images/programme-item/_1200x630_crop_center-center_none/campagnebeeld-Sunsets-horizontaal.jpg",
            "https://www.bartsboekje.com/wp-content/smush-webp/2024/07/Scherm%C2%ADafbeelding-2024-07-04-om-17.56.42-600x420.png.webp"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "Nog te bevestigen",
                months: ["june", "july", "august"],
                price: "free",
                ticketPrice: "Gratis",
                startTime: "22:00",
                languageDetails: { spoken: "Divers", subtitles: "Engels" },
                website: "https://www.eyefilm.nl/sunsets",
                ticketLink: null,
                program: [
                    { date: "Nog niet bekend", title: "Programma 2026 wordt later aangekondigd" }
                ],
                extras: ["Gratis toegang, neem je eigen kleedje mee."]
            },
            2025: {
                year: 2025,
                period: "Nog niet bekend",
                months: ["june", "july", "august"],
                price: "free",
                ticketPrice: "Gratis",
                startTime: "22:00",
                languageDetails: { spoken: "Divers", subtitles: "Engels" },
                website: "https://www.eyefilm.nl/sunsets",
                ticketLink: null,
                program: [
                    { date: "Nog niet bekend", title: "Programma wordt later aangekondigd" }
                ],
                extras: ["Gratis toegang, neem je eigen kleedje mee."]
            }
        }
    },
    {
        id: "moons-of-cavia",
        title: "Moons of Cavia @ Filmhuis Cavia",
        district: "West",
        location: "Tuin Filmhuis Cavia, Van Hallstraat 52, Amsterdam",
        coords: { latitude: 52.3781, longitude: 4.8681 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Van+Hallstraat+52+Amsterdam",
        description: "Het kleinste filmhuis van Amsterdam gaat naar buiten! In de intieme tuin van Filmhuis Cavia geniet je van een eigenzinnig en verrassend programma onder de sterrenhemel. Een unieke, lokale filmervaring.",
        imageUrl: "https://www.filmhuiscavia.nl/application/files/2216/9020/8392/moons-2023-kaboom.jpg",
        imageGallery: [
            "https://filmhuiscavia.nl/application/files/3916/9020/8393/moons-2023-zienema2.jpg",
            "https://filmhuiscavia.nl/application/files/2917/5371/1843/Moons-Poster-2025.png",
            "https://www.filmhuiscavia.nl/application/files/6816/2489/1421/binnentuin-kasparhauser_.jpg"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "Nog te bevestigen",
                months: ["august"],
                price: "free",
                ticketPrice: "Donatie (Cineville geldig)",
                startTime: "20:00 (deuren open)",
                languageDetails: { spoken: "Divers", subtitles: "Engels" },
                website: "https://filmhuiscavia.nl/",
                ticketLink: "https://filmhuiscavia.nl/programma/",
                program: [
                    { date: "Nog te bevestigen", title: "Programma 2026 via de website" }
                ],
                extras: ["Toegang op donatiebasis.", "Cinevillepas is geldig."]
            },
            2025: {
                year: 2025,
                period: "28 - 31 augustus 2025",
                months: ["august"],
                price: "free",
                ticketPrice: "Donatie (Cineville geldig)",
                startTime: "20:00 (deuren open)",
                languageDetails: { spoken: "Divers", subtitles: "Engels" },
                website: "https://filmhuiscavia.nl/",
                ticketLink: "https://filmhuiscavia.nl/programma/",
                program: [
                    { date: "28-31 aug", title: "Programma via de website" }
                ],
                extras: ["Toegang op donatiebasis.", "Cinevillepas is geldig."]
            }
        }
    },
    {
        id: "panorama-nights-lab111",
        title: "Panorama Movie Nights @ Oedipus Craft Space",
        district: "Noord",
        location: "Oedipus Craft Space, Schaafstraat 21, Amsterdam",
        coords: { latitude: 52.3916, longitude: 4.9221 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Oedipus+Craft+Space+Schaafstraat+21+Amsterdam",
        description: "LAB111 en Oedipus Brewing slaan de handen ineen voor Panorama Nights. Geniet van een gecureerde selectie films in de relaxte sfeer van de Oedipus Craft Space, inclusief een speciaal Panorama biertje.",
        imageUrl: "https://oedipus.com/cdn/shop/files/IMG_8232.jpg?v=1752157019&width=750",
        imageGallery: [
            "https://www.lab111.nl/wp-content/uploads/2025/07/image001.png",
            "https://www.yourlittleblackbook.me/wp-content/uploads/2024/10/Oedipus-Craft-Space-Amsterdam-3-marinachef-.jpg"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "Nog te bevestigen",
                months: ["july", "august"],
                price: "paid",
                ticketPrice: "Nog te bevestigen",
                startTime: "21:00",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands" },
                website: "https://www.lab111.nl/lab111-oedipus-brewing-present-panorama-movie-nights/",
                ticketLink: "https://shop.lab111.nl/",
                program: [
                    { date: "Nog te bevestigen", title: "Programma 2026 wordt later aangekondigd", description: "Bekijk de tab 2025 om de vorige editie terug te zien." }
                ],
                extras: ["Samenwerking tussen LAB111 en Oedipus Brewing."]
            },
            2025: {
                year: 2025,
                period: "Woensdagen in juli & aug",
                months: ["july", "august"],
                price: "paid",
                ticketPrice: "€8 (incl. biertje)",
                startTime: "21:00",
                languageDetails: { spoken: "Engels", subtitles: "Nederlands" },
                website: "https://www.lab111.nl/lab111-oedipus-brewing-present-panorama-movie-nights/",
                ticketLink: "https://shop.lab111.nl/",
                program: [
                    { date: "10 jul", title: "Do the Right Thing", imdb: "tt0097216", details: filmDatabase["Do the Right Thing"] },
                    { date: "17 jul", title: "Ghost In The Shell", imdb: "tt0113568", details: filmDatabase["Ghost In The Shell"] },
                    { date: "24 jul", title: "The Terminator", imdb: "tt0088247", details: filmDatabase["The Terminator"] },
                    { date: "31 jul", title: "Her", imdb: "tt1798709", details: filmDatabase["Her"] },
                    { date: "7 aug", title: "Ex Machina", imdb: "tt0470752", details: filmDatabase["Ex Machina"] },
                    { date: "14 aug", title: "When Harry Met Sally...", imdb: "tt0098635", details: filmDatabase["When Harry Met Sally..."] }
                ],
                extras: ["Ticket was inclusief een Oedipus Panorama biertje.", "Samenwerking tussen LAB111 en Oedipus Brewing."]
            }
        }
    },
    {
        id: "cinema-amstelveen-tour",
        title: "Cinema Amstelveen on Tour",
        district: "Zuid",
        location: "Diverse locaties in Amstelveen",
        coords: { latitude: 52.3023, longitude: 4.8453 },
        gmaps: "https://www.google.com/maps/search/?api=1&query=Schouwburg+Amstelveen",
        description: "Cinema Amstelveen trekt eropuit! Geniet van gratis filmvertoningen op verschillende pleinen in Amstelveen, zoals het Stadsplein en het plein bij Theater De Landing. Een gezellig filmevenement voor de hele buurt.",
        imageUrl: "https://www.mijnamstelveen.nl/current/local/runtime/images/17410/1120x630/IMG_1462.jpeg",
        imageGallery: [
            "https://schouwburgamstelveen.nl/media/dx5nff2v/photo-2023-06-30-22-21-58.jpg?anchor=center&mode=crop&width=1436&height=802&rnd=133346681547670000",
            "https://schouwburgamstelveen.nl/media/4c2oqzya/photo-2023-06-30-22-21-55.jpg"
        ],
        availableYears: [2026, 2025],
        editions: {
            2026: {
                year: 2026,
                period: "Nog te bevestigen",
                months: ["september"],
                price: "free",
                ticketPrice: "Gratis (verwacht)",
                startTime: "20:30",
                languageDetails: { spoken: "Nederlands/Engels", subtitles: "Nederlands" },
                website: "https://schouwburgamstelveen.nl/nl/pinfo/2324090/cinema-on-tour",
                ticketLink: null,
                program: [
                    { date: "Nog te bevestigen", title: "Programma 2026 volgt" }
                ],
                extras: ["Gratis toegang op pleinen in Amstelveen."]
            },
            2025: {
                year: 2025,
                period: "5, 6, 12 & 13 september",
                months: ["september"],
                price: "free",
                ticketPrice: "Gratis (verwacht)",
                startTime: "20:30",
                languageDetails: { spoken: "Nederlands/Engels", subtitles: "Nederlands" },
                website: "https://schouwburgamstelveen.nl/nl/pinfo/2324090/cinema-on-tour",
                ticketLink: null,
                program: [
                    { date: "5 & 6 sep", title: "Programma volgt (Stadsplein)" },
                    { date: "12 & 13 sep", title: "Programma volgt (De Landing)" }
                ],
                extras: ["Gratis toegang.", "Locaties: Stadsplein (5 & 6 sep) en plein bij Theater De Landing (12 & 13 sep)."]
            }
        }
    }
];

/**
 * Snapshot of IMDb ratings keyed by IMDb title ID (tt...).
 * Individual ProgramItem.imdbRating values override entries here (e.g. via the Admin panel).
 */
export const imdbRatingsById: Record<string, number> = {
    tt0147800: 7.4, // 10 Things I Hate About You
    tt31355431: 6.3, // 100 Litres of Gold
    tt0120102: 7.1, // 7 Years in Tibet
    tt27989338: 7.4, // A Bright Future
    tt7405458: 7.5, // A Man Called Otto
    tt31835331: 4.9, // A Vida Luminosa
    tt0276751: 7.1, // About a Boy
    tt0211915: 8.3, // Amélie
    tt10304142: 6.2, // Amsterdam
    tt29298482: 7.4, // Anora
    tt0249462: 7.7, // Billy Elliot
    tt29524741: 6.5, // Bitter Gold
    tt1727824: 7.9, // Bohemian Rhapsody
    tt0243155: 6.8, // Bridget Jones's Diary
    tt27534531: 7.8, // Brother Verses Brother
    tt0109382: 7.2, // Caro Diario
    tt0264464: 8.1, // Catch Me If You Can
    tt16426418: 7.0, // Challengers
    tt0092890: 7.1, // Dirty Dancing
    tt0097216: 8.0, // Do the Right Thing
    tt15239678: 8.4, // Dune: Part Two
    tt0470752: 7.7, // Ex Machina
    tt0432283: 7.9, // Fantastic Mr. Fox
    tt22513420: 7.8, // Flow
    tt0109830: 8.8, // Forrest Gump
    tt32319086: 5.8, // Fwends
    tt0113568: 7.9, // Ghost in the Shell
    tt29003323: 6.5, // Gloria!
    tt0077631: 7.2, // Grease
    tt6966692: 8.2, // Green Book
    tt0252487: 8.3, // Hababam Sınıfı
    tt1798709: 7.9, // Her
    tt1319627: 7.2, // In the Heights
    tt0816692: 8.7, // Interstellar
    tt0758758: 8.0, // Into the Wild
    tt0309725: 6.8, // Ja Zuster, Nee Zuster
    tt0248126: 7.5, // Kabhi Khushi Kabhie Gham
    tt27552979: 7.6, // Kneecap
    tt31840813: 6.7, // Kontinental '25
    tt14561712: 7.2, // La Chimera
    tt3783958: 8.0, // La La Land
    tt0118799: 8.6, // La vita è bella
    tt0454876: 7.9, // Life of Pi
    tt3741834: 8.0, // Lion
    tt0449059: 7.8, // Little Miss Sunshine
    tt0335266: 7.7, // Lost in Translation
    tt0795421: 6.5, // Mamma Mia!
    tt0377092: 7.1, // Mean Girls
    tt1605783: 7.6, // Midnight in Paris
    tt0107614: 7.1, // Mrs. Doubtfire
    tt0477348: 8.2, // No Country for Old Men
    tt0125439: 7.2, // Notting Hill
    tt0337692: 6.0, // On the Road
    tt2262245: 6.7, // Paddington in Peru
    tt13238346: 7.8, // Past Lives
    tt27503384: 7.9, // Perfect Days
    tt14230458: 7.7, // Poor Things
    tt1074638: 7.8, // Skyfall
    tt21223406: 6.5, // Sweet Dreams
    tt28424264: 7.2, // Thank You for Banking with Us
    tt0096764: 7.1, // The Adventures of Baron Munchausen
    tt31128189: 6.9, // The Baltimorons
    tt0458352: 7.0, // The Devil Wears Prada
    tt0467597: 6.8, // The Fish Fall in Love
    tt2278388: 8.1, // The Grand Budapest Hotel
    tt0362270: 7.2, // The Life Aquatic with Steve Zissou
    tt1041829: 6.8, // The Proposal
    tt13632948: 6.6, // The Salt Path
    tt0359950: 7.3, // The Secret Life of Walter Mitty
    tt0362227: 7.4, // The Terminal
    tt0088247: 8.1, // The Terminator
    tt0103074: 7.6, // Thelma & Louise
    tt0469494: 8.2, // There Will Be Blood
    tt0097223: 8.1, // Time of the Gypsies
    tt1745960: 8.2, // Top Gun: Maverick
    tt1049413: 8.3, // Up
    tt0497465: 7.1, // Vicky Cristina Barcelona
    tt0098635: 7.7, // When Harry Met Sally...
    tt7160372: 7.3 // The Zone of Interest
};

export const getImdbRating = (
    imdbId?: string | null,
    override?: number | null
): number | null => {
    if (typeof override === 'number' && Number.isFinite(override)) {
        return override;
    }
    if (imdbId && imdbRatingsById[imdbId] !== undefined) {
        return imdbRatingsById[imdbId];
    }
    return null;
};

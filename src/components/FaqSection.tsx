import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FaqItem {
    q: string;
    a: string;
}

const FAQS: FaqItem[] = [
    {
        q: 'Wat moet ik meenemen naar een buitenbioscoop?',
        a: "Een warm dekentje of een extra trui is altijd een goed idee, want het kan 's avonds afkoelen. Soms kun je stoelen huren, maar een eigen comfortabel kussentje kan fijn zijn. Vergeet ook je pinpas niet, want veel locaties zijn cashless."
    },
    {
        q: 'Gaan de voorstellingen door als het regent?',
        a: "Dit verschilt per organisatie. Grote festivals zoals Movies at H'ART delen poncho's uit, terwijl locaties als Pllek de voorstelling annuleren bij slecht weer. Check altijd de website of social media van het evenement op de dag zelf voor de laatste updates."
    },
    {
        q: 'Mag ik mijn eigen eten en drinken meenemen?',
        a: 'Bij de meeste commerciële evenementen is dit niet toegestaan, omdat ze zelf foodtrucks en bars hebben. Bij gratis buurtinitiatieven zoals West Beach Film Festival is het vaak wel mogelijk. Controleer de huisregels op de website van de organisator.'
    },
    {
        q: 'Zijn honden toegestaan?',
        a: "Over het algemeen niet, tenzij het specifiek wordt aangegeven. Een uitzondering is de 'Cinetree Dog Night' in het Amsterdamse Bostheater, waar je trouwe viervoeter van harte welkom is."
    },
    {
        q: 'Hoe laat beginnen de films?',
        a: 'De films starten meestal rond zonsondergang. In augustus is dit vaak tussen 21:00 en 21:30. In september kan dit al iets vroeger zijn. De exacte starttijd staat meestal vermeld bij het programma.'
    },
    {
        q: 'Is er ondertiteling beschikbaar?',
        a: 'Bijna alle buitenlandse films worden vertoond in hun originele taal met Nederlandse ondertiteling. Bij evenementen met een zeer internationaal publiek (zoals Pluk de Nacht) kan de ondertiteling soms Engels zijn. Check de details in de pop-up!'
    },
    {
        q: 'Moet ik van tevoren een kaartje kopen?',
        a: 'Voor populaire betaalde evenementen is het sterk aan te raden om online van tevoren je ticket te kopen, omdat ze snel uitverkocht kunnen zijn. Voor gratis evenementen geldt: kom op tijd om een goed plekje te bemachtigen.'
    },
    {
        q: 'Zijn de locaties rolstoeltoegankelijk?',
        a: 'De toegankelijkheid varieert sterk per locatie. Een aangelegd terras zoals bij NEMO is beter toegankelijk dan een stadsstrand. Neem bij twijfel altijd even contact op met de organisatie van het evenement.'
    },
    {
        q: 'Wat is het verschil tussen al die evenementen?',
        a: 'Elk festival heeft zijn eigen sfeer! Van de arthouse-films bij Pluk de Nacht en de klassiekers in de chique tuin van het H\'ART museum, tot de gratis buurtfeesten bij West Beach en Bijlmerbios. Er is echt voor ieder wat wils.'
    },
    {
        q: 'Waar vind ik de meest actuele informatie?',
        a: 'Deze website doet zijn best om alles zo actueel mogelijk te houden, maar het programma kan altijd wijzigen. De officiële website van het evenement (de links vind je in de pop-up) is altijd de meest betrouwbare bron voor last-minute wijzigingen.'
    }
];

export const FaqSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="faq-section">
            <div className="faq-header">
                <h2 className="font-heading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem', fontSize: '1.8rem' }}>
                    <HelpCircle size={26} style={{ color: 'var(--primary-accent)' }} />
                    <span>Veelgestelde Vragen</span>
                </h2>
            </div>

            <div className="faq-list">
                {FAQS.map((faq, index) => {
                    const isOpen = openIndex === index;
                    return (
                        <div key={faq.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                            <button
                                className="faq-question"
                                onClick={() => setOpenIndex(isOpen ? null : index)}
                                aria-expanded={isOpen}
                            >
                                <span>{faq.q}</span>
                                <ChevronDown size={18} className="faq-chevron" />
                            </button>
                            {isOpen && <div className="faq-answer">{faq.a}</div>}
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

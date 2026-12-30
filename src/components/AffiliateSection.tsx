import React from 'react';
import { ExternalLink, Tv } from 'lucide-react';
import { AffiliateService } from '../types';

interface AffiliateSectionProps {
    services: AffiliateService[];
}

export const AffiliateSection: React.FC<AffiliateSectionProps> = ({ services }) => {
    return (
        <section className="affiliates-section">
            <div className="affiliates-header">
                <h2 className="affiliates-title font-heading" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.6rem' }}>
                    <Tv size={28} style={{ color: 'var(--accent-cyan)' }} />
                    <span>Film Nét Gemist of Thuis Streamen?</span>
                </h2>
                <p style={{ color: 'var(--text-muted)' }}>
                    Bekijk de nieuwste bioscoop- en festivalparels op onderstaande partner-streamingdiensten:
                </p>
            </div>

            <div className="affiliates-grid">
                {services.map((service) => (
                    <div key={service.id} className="affiliate-card">
                        {service.badgeText && (
                            <span className="badge badge-year" style={{ marginBottom: '0.75rem', fontSize: '0.7rem' }}>
                                {service.badgeText}
                            </span>
                        )}
                        <img
                            src={service.logoUrl}
                            alt={service.name}
                            className="affiliate-logo"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src =
                                    'https://placehold.co/150x50/161c2d/ffffff?text=' + encodeURIComponent(service.name);
                            }}
                        />
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{service.name}</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                            {service.description}
                        </p>
                        <a
                            href={service.affiliateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="affiliate-cta"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                        >
                            <span>{service.ctaText}</span>
                            <ExternalLink size={14} />
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
};

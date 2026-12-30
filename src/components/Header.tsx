import React from 'react';
import { Film, Sliders, Calendar, Sparkles } from 'lucide-react';

interface HeaderProps {
    activeYear: number | 'all';
    onSelectYear: (year: number | 'all') => void;
    onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeYear, onSelectYear, onOpenAdmin }) => {
    return (
        <header className="site-header">
            <div className="container header-inner">
                <div className="brand">
                    <div className="brand-icon">
                        <Film size={26} />
                    </div>
                    <div>
                        <div className="brand-title">Buitenbios Amsterdam</div>
                        <div className="brand-tagline">De complete openluchtcinema gids voor 2026 & archief</div>
                    </div>
                </div>

                <div className="header-actions">
                    <div className="year-toggle-group" aria-label="Kies editie jaar">
                        <button
                            className={`year-toggle-btn ${activeYear === 2026 ? 'active' : ''}`}
                            onClick={() => onSelectYear(2026)}
                        >
                            2026 <Sparkles size={12} style={{ display: 'inline', marginLeft: 2 }} />
                        </button>
                        <button
                            className={`year-toggle-btn ${activeYear === 2025 ? 'active' : ''}`}
                            onClick={() => onSelectYear(2025)}
                        >
                            2025
                        </button>
                        <button
                            className={`year-toggle-btn ${activeYear === 'all' ? 'active' : ''}`}
                            onClick={() => onSelectYear('all')}
                        >
                            Alle Edities
                        </button>
                    </div>

                    <button className="admin-toggle-btn" onClick={onOpenAdmin} title="Beheerder Panel">
                        <Sliders size={18} />
                        <span>Admin</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

import React from 'react';
import { Search, RotateCcw, Filter } from 'lucide-react';
import { FilterState } from '../types';

interface FilterBarProps {
    filters: FilterState;
    availableDates: string[];
    onFilterChange: (newFilters: Partial<FilterState>) => void;
    onReset: () => void;
}

const DISTRICTS = ['Centrum', 'Noord', 'Oost', 'West', 'Nieuw-West', 'Zuid', 'Zuidoost'];

export const FilterBar: React.FC<FilterBarProps> = ({ filters, availableDates, onFilterChange, onReset }) => {
    return (
        <div className="filter-bar">
            <div className="search-input-wrapper">
                <Search size={18} className="search-icon" />
                <input
                    type="text"
                    placeholder="Zoek op festivalnaam, filmtitel, locatie of acteur..."
                    value={filters.searchQuery}
                    onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
                />
            </div>

            <div className="filter-control">
                <label>Datum</label>
                <select
                    value={filters.date}
                    onChange={(e) => onFilterChange({ date: e.target.value })}
                >
                    <option value="all">Alle Data</option>
                    {availableDates.map((d) => (
                        <option key={d} value={d}>
                            {d}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-control">
                <label>Stadsdeel</label>
                <select
                    value={filters.district}
                    onChange={(e) => onFilterChange({ district: e.target.value })}
                >
                    <option value="all">Alle Stadsdelen</option>
                    {DISTRICTS.map((d) => (
                        <option key={d} value={d}>
                            {d}
                        </option>
                    ))}
                </select>
            </div>

            <div className="filter-control">
                <label>Prijs</label>
                <select
                    value={filters.price}
                    onChange={(e) => onFilterChange({ price: e.target.value })}
                >
                    <option value="all">Alle Prijzen</option>
                    <option value="free">Gratis Toegang</option>
                    <option value="paid">Betaald</option>
                </select>
            </div>

            <div className="filter-control">
                <label>Editie Jaar</label>
                <select
                    value={filters.editionYear}
                    onChange={(e) => {
                        const val = e.target.value;
                        onFilterChange({ editionYear: val === 'all' ? 'all' : parseInt(val, 10) });
                    }}
                >
                    <option value="all">Alle Edities</option>
                    <option value="2026">2026 (Actueel)</option>
                    <option value="2025">2025 (Archief)</option>
                </select>
            </div>

            <div className="filter-control" style={{ justifyContent: 'flex-end' }}>
                <label style={{ opacity: 0 }}>Reset</label>
                <button
                    onClick={onReset}
                    className="admin-toggle-btn"
                    style={{ justifyContent: 'center' }}
                >
                    <RotateCcw size={16} />
                    <span>Reset</span>
                </button>
            </div>
        </div>
    );
};

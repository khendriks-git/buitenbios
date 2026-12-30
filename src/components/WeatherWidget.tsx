import React, { useEffect, useState } from 'react';
import { CloudSun } from 'lucide-react';

interface WeatherWidgetProps {
    latitude: number;
    longitude: number;
}

interface DayForecast {
    dateKey: string;
    dayName: string;
    dayDate: string;
    temp: string;
    code: number;
}

const getWeatherIcon = (code: number): string => {
    if ([0, 1].includes(code)) return '☀️';
    if (code === 2) return '⛅️';
    if (code === 3) return '☁️';
    if ([45, 48].includes(code)) return '🌫️';
    if ([51, 53, 55, 56, 57].includes(code)) return '🌦️';
    if ([61, 63, 65, 66, 67].includes(code)) return '🌧️';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return '❄️';
    if ([80, 81, 82].includes(code)) return '🌧️';
    if ([95, 96, 99].includes(code)) return '⛈️';
    return '❔';
};

const getWeatherDescription = (code: number): string => {
    const descriptions: Record<number, string> = {
        0: 'Heldere hemel',
        1: 'Grotendeels helder',
        2: 'Gedeeltelijk bewolkt',
        3: 'Bewolkt',
        45: 'Mist',
        48: 'Rijpende mist',
        51: 'Lichte motregen',
        53: 'Matige motregen',
        55: 'Dichte motregen',
        61: 'Lichte regen',
        63: 'Matige regen',
        65: 'Zware regen',
        80: 'Lichte regenbuien',
        81: 'Matige regenbuien',
        82: 'Hevige regenbuien',
        95: 'Onweer',
        96: 'Onweer met lichte hagel',
        99: 'Onweer met zware hagel'
    };
    return descriptions[code] || 'Weer onbekend';
};

export const WeatherWidget: React.FC<WeatherWidgetProps> = ({ latitude, longitude }) => {
    const [days, setDays] = useState<DayForecast[] | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        let cancelled = false;
        setDays(null);
        setError(false);

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min&timezone=Europe/Amsterdam&forecast_days=5`;

        fetch(url)
            .then((res) => {
                if (!res.ok) throw new Error('Weather data not available');
                return res.json();
            })
            .then((data) => {
                if (cancelled) return;
                const parsed: DayForecast[] = data.daily.time.map((time: string, index: number) => {
                    const date = new Date(time);
                    const datePart = time.split('T')[0];
                    const hourIndex = data.hourly.time.findIndex((h: string) =>
                        h.startsWith(`${datePart}T21:00`)
                    );
                    const eveningTemp =
                        hourIndex !== -1 ? `${Math.round(data.hourly.temperature_2m[hourIndex])}°` : '--';
                    const eveningCode =
                        hourIndex !== -1
                            ? data.hourly.weathercode[hourIndex]
                            : data.daily.weathercode[index];

                    return {
                        dateKey: time,
                        dayName: date.toLocaleDateString('nl-NL', { weekday: 'short' }),
                        dayDate: date.toLocaleDateString('nl-NL', { day: 'numeric', month: 'short' }),
                        temp: eveningTemp,
                        code: eveningCode
                    };
                });
                setDays(parsed);
            })
            .catch(() => {
                if (!cancelled) setError(true);
            });

        return () => {
            cancelled = true;
        };
    }, [latitude, longitude]);

    return (
        <div className="weather-box">
            <div className="weather-box-header">
                <CloudSun size={20} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
                <div>
                    <strong>Avondweerbericht (21:00)</strong>
                    <span className="weather-box-sub">5-daagse verwachting voor deze locatie</span>
                </div>
            </div>

            {error ? (
                <p className="weather-status">
                    Kon de weersvoorspelling niet ophalen. Check de website van het evenement bij slecht weer.
                </p>
            ) : !days ? (
                <p className="weather-status">Weersvoorspelling laden...</p>
            ) : (
                <div className="weather-forecast-grid">
                    {days.map((day) => (
                        <div key={day.dateKey} className="weather-day-card">
                            <div className="weather-day-name">{day.dayName}</div>
                            <div className="weather-day-date">{day.dayDate}</div>
                            <div
                                className="weather-day-icon"
                                title={getWeatherDescription(day.code)}
                                aria-label={getWeatherDescription(day.code)}
                            >
                                {getWeatherIcon(day.code)}
                            </div>
                            <div className="weather-day-temp">{day.temp}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

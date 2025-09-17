enum MoonPhase {
    NewMoon = "🌑 Noew Moon",
    WaxingCrescent = "🌒 Waxing Crescent",
    FirstQuarter = "🌓 First Quarter",
    WaxingGibbous = "🌔 Waxing Gibbous",
    FullMoon = "🌕 Full Moon",
    WaningGibbous = "🌖 Waning Gibbous",
    LastQuarter = "🌗 Last Quarter",
    WaningCrescent = "🌘 Waning Crescent",
}

export class MoonPhaseSource {

    getMoonPhase(date: Date): { phaseFraction: number, moonPhase: MoonPhase } {
        // Reference New Moon (2000-01-06 18:14 UTC)
        const knownNewMoon = new Date(Date.UTC(2000, 0, 6, 18, 14));
        const lunarCycle = 29.530588853; // average length in days

        // Days since reference new moon
        const daysSinceNewMoon =
            (date.getTime() - knownNewMoon.getTime()) / (1000 * 60 * 60 * 24);

        // Normalize phase into [0, 1)
        const phase = (daysSinceNewMoon % lunarCycle + lunarCycle) % lunarCycle;
        const phaseFraction = phase / lunarCycle;

        if (phaseFraction < 0.03 || phaseFraction >= 0.97) return { phaseFraction, moonPhase: MoonPhase.NewMoon };
        if (phaseFraction < 0.25) return { phaseFraction, moonPhase: MoonPhase.WaxingCrescent };
        if (phaseFraction < 0.27) return { phaseFraction, moonPhase: MoonPhase.FirstQuarter };
        if (phaseFraction < 0.50) return { phaseFraction, moonPhase: MoonPhase.WaxingGibbous };
        if (phaseFraction < 0.53) return { phaseFraction, moonPhase: MoonPhase.FullMoon };
        if (phaseFraction < 0.75) return { phaseFraction, moonPhase: MoonPhase.WaningGibbous };
        if (phaseFraction < 0.77) return { phaseFraction, moonPhase: MoonPhase.LastQuarter };
        return {
            phaseFraction,
            moonPhase: MoonPhase.WaningCrescent
        };
    }
}
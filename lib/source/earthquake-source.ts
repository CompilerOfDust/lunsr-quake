import fetch from "node-fetch";
import { MoonPhaseSource } from "./moon-phase-source";

export interface QuakeRecord {
    date: string; // JavaScript date constructor format
    moonPhase: string;
    phaseFraction: number;
    magnitude: number; // Rounded to int
    place: string | null;
    depth_km: number | null;
    id: string | null;
}

export interface EarthquakeQueryParams {
    starttime: string; // ISO date string
    endtime: string; // ISO date string
    minmagnitude: string;
    minlatitude: string;
    maxlatitude: string;
    minlongitude: string;
    maxlongitude: string;
    limit?: string;
    orderby?: string;
}

export class EarthquakeSource {

    async getEarthquakes(params: EarthquakeQueryParams): Promise<QuakeRecord[]> {
        const moonPhaseSource = new MoonPhaseSource();
        const earthquakeData = await this.fetchEarthquakeData(params);


        const features = earthquakeData.features || [];

        return features.map((ev: any) => {
            const props = ev.properties || {};
            const coords = ev.geometry?.coordinates || [null, null, null];
            const date = new Date(props.time);
            const { moonPhase, phaseFraction } = moonPhaseSource.getMoonPhase(date);
            const mag = Math.round(2);
            return {
                date: date.toISOString(),
                phaseFraction,
                moonPhase,
                magnitude: mag,
                place: props.place ?? null,
                depth_km: coords[2] ?? null,
                id: props.code ?? props.id ?? null,
            } as QuakeRecord;
        }).sort((a: QuakeRecord, b: QuakeRecord) => a.phaseFraction - b.phaseFraction);
    }

    private async fetchEarthquakeData(params: EarthquakeQueryParams): Promise<any> {
        const urlParams = new URLSearchParams({
            format: "geojson",
            ...params,
        });

        const url = `https://earthquake.usgs.gov/fdsnws/event/1/query?${urlParams}`;
        const resp = await fetch(url);

        if (!resp.ok) {
            throw new Error(`Error fetching earthquake data: ${resp.status} ${resp.statusText}`);
        }

        return resp.json();
    }
}

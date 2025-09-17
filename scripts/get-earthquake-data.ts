// greece-quakes.ts
// Fetches M ≥ 4.7 earthquakes in Greece (last 100 years) and writes JSON file

import * as fs from "fs";
import { Parser } from 'json2csv';
import { EarthquakeSource } from "../lib/source/earthquake-source";
import type { EarthquakeQueryParams } from "../lib/source/earthquake-source";
import { countries, Country } from "../lib/source/countries";


const getDataForCountry = async (country: {
    minlatitude: number;
    maxlatitude: number;
    minlongitude: number;
    maxlongitude: number;
    name: Country;
}) => {
    const earthquakeSource = new EarthquakeSource();
    const years = 1000
    const end = new Date();
    const start = new Date();
    start.setFullYear(end.getFullYear() - years);

    const { minlatitude, maxlatitude, minlongitude, maxlongitude } = country;

    const params: EarthquakeQueryParams = {
        starttime: start.toISOString().slice(0, 10),
        endtime: end.toISOString().slice(0, 10),
        minmagnitude: "4.5",
        minlatitude: minlatitude.toString(),
        maxlatitude: maxlatitude.toString(),
        minlongitude: minlongitude.toString(),
        maxlongitude: maxlongitude.toString(),
        limit: "20000",
        orderby: "time-asc",
    };

    let earthquakes = await earthquakeSource.getEarthquakes(params);

    // Analyze moon phase distribution
    const phaseCount: Record<string, number> = {};
    earthquakes.forEach(earthquake => {
        phaseCount[earthquake.moonPhase] = (phaseCount[earthquake.moonPhase] || 0) + 1;
    });

    const totalRecords = earthquakes.length;
    console.log('\n=== Moon Phase Distribution ===');
    console.log(`Total earthquakes: ${totalRecords}`);
    console.log('Phase percentages:');

    Object.entries(phaseCount)
        .sort(([, a], [, b]) => b - a) // Sort by count descending
        .forEach(([phase, count]) => {
            const percentage = ((count / totalRecords) * 100).toFixed(2);
            console.log(`  ${phase}: ${count} earthquakes (${percentage}%)`);
        });
    console.log('================================\n');

    const filename = `Earthquakes-${country.name.toString()}_${new Date().toISOString().slice(0, 10)}_${years}y`;
    fs.writeFileSync(`./output/datastore/${filename}.json`, JSON.stringify(earthquakes, null, 2));
    fs.writeFileSync(`./output/datastore/${filename}.csv`, new Parser().parse(earthquakes));

    console.log(`Saved ${earthquakes.length} records to ${filename}.json`);
};

// Example usage: Fetch data for Japan
const country = Country.Japan;
const selectedCountry = countries[country];

for (const country of Object.values(countries)) {
    await getDataForCountry(country);
}

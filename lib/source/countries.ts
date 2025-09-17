export enum Country {
    Japan = "Japan",
    Indonesia = "Indonesia",
    Chile = "Chile",
    Turkey = "Turkey",
    Greece = "Greece",
    Mexico = "Mexico",
    Philippines = "Philippines",
    NewZealand = "New Zealand",
    Italy = "Italy",
    US_California = "United States (California)",
    US_Alaska = "United States (Alaska)"
}

export const countries = {
    [Country.Japan]: {
        minlatitude: 24,
        maxlatitude: 46,
        minlongitude: 122,
        maxlongitude: 146,
        name: Country.Japan
    },
    [Country.Indonesia]: {
        minlatitude: -11,
        maxlatitude: 6,
        minlongitude: 95,
        maxlongitude: 141,
        name: Country.Indonesia
    },
    [Country.Chile]: {
        minlatitude: -56,
        maxlatitude: -17,
        minlongitude: -75,
        maxlongitude: -66,
        name: Country.Chile
    },
    [Country.Turkey]: {
        minlatitude: 36,
        maxlatitude: 42,
        minlongitude: 26,
        maxlongitude: 45,
        name: Country.Turkey
    },
    [Country.Greece]: {
        minlatitude: 34,
        maxlatitude: 42,
        minlongitude: 19,
        maxlongitude: 30,
        name: Country.Greece
    },
    [Country.Mexico]: {
        minlatitude: 14,
        maxlatitude: 32,
        minlongitude: -118,
        maxlongitude: -86,
        name: Country.Mexico
    },
    [Country.Philippines]: {
        minlatitude: 5,
        maxlatitude: 20,
        minlongitude: 116,
        maxlongitude: 126,
        name: Country.Philippines
    },
    [Country.NewZealand]: {
        minlatitude: -47,
        maxlatitude: -34,
        minlongitude: 166,
        maxlongitude: 179,
        name: Country.NewZealand
    },
    [Country.Italy]: {
        minlatitude: 36,
        maxlatitude: 47,
        minlongitude: 6,
        maxlongitude: 19,
        name: Country.Italy
    },
    [Country.US_California]: {
        minlatitude: 32,
        maxlatitude: 42,
        minlongitude: -124,
        maxlongitude: -114,
        name: Country.US_California
    },
    [Country.US_Alaska]: {
        minlatitude: 51,
        maxlatitude: 71,
        minlongitude: -172,
        maxlongitude: -130,
        name: Country.US_Alaska
    }
};

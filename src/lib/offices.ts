export type Office = {
  city: string;
  country: string;
  countryCode: string;
  lines: string[];
  timeZone: string;
  map: string;
};

const mapOf = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

export const OFFICES: Office[] = [
  {
    city: "Croydon",
    country: "London, UK",
    countryCode: "GB",
    lines: ["Start Up Croydon, Weatherill House", "23 Whitestone Way, CR0 4WF"],
    timeZone: "Europe/London",
    map: mapOf("Start Up Croydon, Weatherill House, 23 Whitestone Way, CR0 4WF"),
  },
  {
    city: "Lagos",
    country: "Nigeria",
    countryCode: "NG",
    lines: ["427 Oluwadamilola Fashade Street", "Omole Phase 1"],
    timeZone: "Africa/Lagos",
    map: mapOf("427 Oluwadamilola Fashade Street, Omole Phase 1, Lagos"),
  },
];

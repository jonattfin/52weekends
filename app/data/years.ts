export type Adventure = {
  slug: string;
  number: string;
  title: string;
  place: string;
  date: string;
  type: string;
  weather: string;
  distance: string;
  duration: string;
  image: string;
};

export type Year = {
  year: number;
  status: "active" | "planned";
  theme: string;
  entries: Adventure[];
};

export const years: Year[] = [
  {
    year: 2027,
    status: "active",
    theme: "Begin with awareness",
    entries: [
      {
        slug: "weekend-01",
        number: "01",
        title: "A colder kind of quiet",
        place: "Snowdonia, Wales",
        date: "17 Jan 2027",
        type: "Winter hike",
        weather: "2°C / Light snow",
        distance: "14.2 km",
        duration: "5 hr 20 min",
        image:
          "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85",
      },
      {
        slug: "weekend-02",
        number: "02",
        title: "The ridge after the rain",
        place: "Lake District, England",
        date: "24 Jan 2027",
        type: "Ridge walk",
        weather: "7°C / Heavy rain",
        distance: "18.6 km",
        duration: "6 hr 10 min",
        image:
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85",
      },
      {
        slug: "weekend-03",
        number: "03",
        title: "Two hours before sunrise",
        place: "Cairngorms, Scotland",
        date: "31 Jan 2027",
        type: "Dawn ascent",
        weather: "-4°C / Clear",
        distance: "16.8 km",
        duration: "7 hr 05 min",
        image:
          "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=1800&q=85",
      },
    ],
  },
  {
    year: 2028,
    status: "planned",
    theme: "Move with purpose",
    entries: [],
  },
  {
    year: 2029,
    status: "planned",
    theme: "Build for the long distance",
    entries: [],
  },
];

export function getYear(year: number) {
  return years.find((item) => item.year === year);
}

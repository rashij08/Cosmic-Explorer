export interface Planet {
  id: string;
  name: string;
  tagline: string;
  diameter: string;
  distanceFromSun: string;
  dayLength: string;
  yearLength: string;
  temperature: string;
  moons: string;
  description: string;
  color: string;
  orbitSpeed: string;
}

export const planetData: Planet[] = [
  {
    id: "mercury",
    name: "Mercury",
    tagline: "The Swift Messenger",
    diameter: "4,879 km",
    distanceFromSun: "57.9 million km",
    dayLength: "59 Earth days",
    yearLength: "88 Earth days",
    temperature: "-180°C to 430°C",
    moons: "0",
    description: "Mercury is the smallest planet in our solar system and the closest to the Sun. It has a heavily cratered surface and experiences extreme temperature variations. Despite being the closest planet to the Sun, it is not the hottest planet.",
    color: "#A0A0A0",
    orbitSpeed: "47.87 km/s"
  },
  {
    id: "venus",
    name: "Venus",
    tagline: "Earth's Twin Sister",
    diameter: "12,104 km",
    distanceFromSun: "108.2 million km",
    dayLength: "243 Earth days",
    yearLength: "225 Earth days",
    temperature: "462°C (average)",
    moons: "0",
    description: "Venus is the second planet from the Sun and is often called Earth's sister planet due to their similar size. It has a thick, toxic atmosphere and is the hottest planet in our solar system due to its runaway greenhouse effect. Venus rotates in the opposite direction to most planets.",
    color: "#FFC649",
    orbitSpeed: "35.02 km/s"
  },
  {
    id: "earth",
    name: "Earth",
    tagline: "The Blue Marble",
    diameter: "12,742 km",
    distanceFromSun: "149.6 million km",
    dayLength: "24 hours",
    yearLength: "365.25 days",
    temperature: "-88°C to 58°C",
    moons: "1 (The Moon)",
    description: "Earth is the third planet from the Sun and the only known planet to harbor life. It has a diverse climate and is covered by 71% water. Earth's atmosphere protects us from harmful solar radiation and meteors. It is our home in the vast cosmos.",
    color: "#4A90E2",
    orbitSpeed: "29.78 km/s"
  },
  {
    id: "mars",
    name: "Mars",
    tagline: "The Red Planet",
    diameter: "6,779 km",
    distanceFromSun: "227.9 million km",
    dayLength: "24.6 hours",
    yearLength: "687 Earth days",
    temperature: "-140°C to 20°C",
    moons: "2 (Phobos & Deimos)",
    description: "Mars is the fourth planet from the Sun, known for its reddish appearance caused by iron oxide on its surface. It has the largest volcano and deepest canyon in the solar system. Scientists believe Mars once had liquid water and may have supported microbial life.",
    color: "#E27B58",
    orbitSpeed: "24.07 km/s"
  },
  {
    id: "jupiter",
    name: "Jupiter",
    tagline: "The Giant King",
    diameter: "139,820 km",
    distanceFromSun: "778.5 million km",
    dayLength: "10 hours",
    yearLength: "12 Earth years",
    temperature: "-145°C (cloud tops)",
    moons: "95+ known moons",
    description: "Jupiter is the largest planet in our solar system, a gas giant with a mass more than twice that of all other planets combined. Its Great Red Spot is a massive storm that has raged for hundreds of years. Jupiter's strong magnetic field creates spectacular auroras.",
    color: "#C88B3A",
    orbitSpeed: "13.07 km/s"
  },
  {
    id: "saturn",
    name: "Saturn",
    tagline: "Lord of the Rings",
    diameter: "116,460 km",
    distanceFromSun: "1.4 billion km",
    dayLength: "10.7 hours",
    yearLength: "29 Earth years",
    temperature: "-178°C (cloud tops)",
    moons: "146+ known moons",
    description: "Saturn is the sixth planet from the Sun and is famous for its stunning ring system made of ice and rock particles. It is a gas giant with a lower density than water. Saturn's largest moon, Titan, has a thick atmosphere and liquid methane lakes.",
    color: "#FAD5A5",
    orbitSpeed: "9.69 km/s"
  },
  {
    id: "uranus",
    name: "Uranus",
    tagline: "The Sideways Planet",
    diameter: "50,724 km",
    distanceFromSun: "2.9 billion km",
    dayLength: "17.2 hours",
    yearLength: "84 Earth years",
    temperature: "-224°C",
    moons: "27+ known moons",
    description: "Uranus is the seventh planet from the Sun and rotates on its side, likely due to a massive collision in its past. It is an ice giant with a blue-green color from methane in its atmosphere. Uranus has faint rings and experiences extreme seasonal variations.",
    color: "#4FD0E7",
    orbitSpeed: "6.81 km/s"
  },
  {
    id: "neptune",
    name: "Neptune",
    tagline: "The Mystic Blue",
    diameter: "49,244 km",
    distanceFromSun: "4.5 billion km",
    dayLength: "16 hours",
    yearLength: "165 Earth years",
    temperature: "-214°C",
    moons: "14+ known moons",
    description: "Neptune is the eighth and farthest planet from the Sun in our solar system. It is a deep blue ice giant with the fastest winds in the solar system, reaching speeds of 2,100 km/h. Neptune was the first planet discovered through mathematical predictions rather than direct observation.",
    color: "#4169E1",
    orbitSpeed: "5.43 km/s"
  }
];

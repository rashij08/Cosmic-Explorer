export interface MoonData {
  name: string;
  tagline: string;
  diameter: string;
  distanceFromEarth: string;
  orbitalPeriod: string;
  surfaceArea: string;
  mass: string;
  gravity: string;
  temperature: string;
  about: string;
  formation: string;
  phases: string[];
}

export const moonData: MoonData = {
  name: "The Moon",
  tagline: "Earth's Eternal Companion",
  diameter: "3,474 km",
  distanceFromEarth: "384,400 km (average)",
  orbitalPeriod: "27.3 days",
  surfaceArea: "37.9 million km²",
  mass: "7.35 × 10²² kg",
  gravity: "1.62 m/s² (1/6 of Earth)",
  temperature: "-173°C to 127°C",
  about: "The Moon is Earth's only natural satellite and the fifth-largest moon in the solar system. It is the brightest object in our night sky and has fascinated humanity since the dawn of time. The Moon's gravitational pull creates tides in Earth's oceans and has helped stabilize our planet's rotation over billions of years.",
  formation: "The Moon is believed to have formed about 4.5 billion years ago, shortly after Earth. The most widely accepted theory is the Giant Impact Hypothesis, which suggests that a Mars-sized body collided with the early Earth, and the debris from this impact coalesced to form the Moon. This violent birth explains why the Moon's composition is similar to Earth's crust.",
  phases: [
    "New Moon - The Moon is between Earth and the Sun, invisible from Earth",
    "Waxing Crescent - A small sliver of the Moon becomes visible",
    "First Quarter - Half of the Moon is illuminated",
    "Waxing Gibbous - More than half of the Moon is visible",
    "Full Moon - The entire face of the Moon is illuminated",
    "Waning Gibbous - The illumination begins to decrease",
    "Last Quarter - Half of the Moon is illuminated again",
    "Waning Crescent - Only a small sliver remains visible"
  ]
};

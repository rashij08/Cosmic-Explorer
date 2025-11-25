import { useNavigate } from "react-router-dom";
import { planetData } from "@/data/planetData";
import Starfield from "./Starfield";
import { Button } from "@/components/ui/button";

const GalaxyHome = () => {
  const navigate = useNavigate();

  // Define orbital distances for each planet (in pixels from center)
  const orbitalDistances = [120, 170, 220, 280, 380, 460, 540, 620];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Starfield />
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center mb-16 animate-fadeIn">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 cosmic-title animate-float">
            COSMIC EXPLORER
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 glow-text">
            Journey Through Our Solar System
          </p>
          <div className="mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-primary via-secondary to-accent rounded-full" />
        </div>

        {/* Solar System Container */}
        <div className="relative w-full max-w-6xl mx-auto" style={{ height: '1300px' }}>
          {/* Sun at center */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div 
              className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500 animate-pulse"
              style={{ 
                boxShadow: "0 0 80px rgba(251, 191, 36, 0.9), 0 0 120px rgba(251, 191, 36, 0.6), inset 0 0 40px rgba(255, 255, 255, 0.5)" 
              }}
            />
            <p className="text-center mt-3 text-sm font-bold glow-gold-text">The Sun</p>
          </div>

          {/* Orbital paths and planets */}
          {planetData.map((planet, index) => {
            const orbitRadius = orbitalDistances[index];
            const animationDuration = 10 + index * 5; // Different speeds for each planet
            
            return (
              <div key={planet.id}>
                {/* Orbital path ring */}
                <div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-dashed border-primary/20 rounded-full pointer-events-none"
                  style={{
                    width: `${orbitRadius * 2}px`,
                    height: `${orbitRadius * 2}px`,
                  }}
                />
                
                {/* Rotating container for orbit */}
                <div
                  className="absolute top-1/2 left-1/2 pointer-events-none"
                  style={{
                    width: `${orbitRadius * 2}px`,
                    height: `${orbitRadius * 2}px`,
                    marginLeft: `-${orbitRadius}px`,
                    marginTop: `-${orbitRadius}px`,
                    animation: `orbitRotate ${animationDuration}s linear infinite`,
                  }}
                >
                  {/* Planet positioned at edge of rotating container */}
                  <div
                    className="absolute top-0 left-1/2 transform -translate-x-1/2 cursor-pointer group pointer-events-auto"
                  >
                    <div
                      className="relative transition-transform duration-300 group-hover:scale-150"
                      onClick={() => navigate(`/planet/${planet.id}`)}
                    >
                      {/* Planet sphere */}
                      <div
                        className="w-12 h-12 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: planet.color,
                          boxShadow: `0 0 20px ${planet.color}80, inset 0 0 15px rgba(255,255,255,0.3)`,
                        }}
                      />
                      
                      {/* Planet name tooltip - shows on hover */}
                      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                        <div className="bg-cosmic-card/95 backdrop-blur-md border-2 border-primary/70 px-4 py-2 rounded-lg whitespace-nowrap" style={{ boxShadow: "var(--glow-cyan)" }}>
                          <p className="text-base font-bold glow-text">{planet.name}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default GalaxyHome;

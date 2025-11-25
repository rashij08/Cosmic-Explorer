import { useParams, useNavigate } from "react-router-dom";
import { planetData } from "@/data/planetData";
import Starfield from "./Starfield";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const PlanetPage = () => {
  const { planetId } = useParams();
  const navigate = useNavigate();
  const planet = planetData.find(p => p.id === planetId);

  if (!planet) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Planet Not Found</h1>
          <Button onClick={() => navigate("/")}>Return to Galaxy</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Starfield />
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <Button
          onClick={() => navigate("/")}
          variant="outline"
          className="mb-8 bg-cosmic-card/50 backdrop-blur-sm border-primary hover:bg-primary/20"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Galaxy
        </Button>

        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fadeIn">
            <div
              className="w-32 h-32 mx-auto mb-6 rounded-full shadow-2xl animate-float"
              style={{
                backgroundColor: planet.color,
                boxShadow: `0 0 60px ${planet.color}, inset 0 0 40px rgba(255,255,255,0.3)`
              }}
            />
            <h1 className="text-5xl md:text-7xl font-bold mb-4 cosmic-title">
              {planet.name}
            </h1>
            <p className="text-2xl text-foreground/70 glow-text">{planet.tagline}</p>
          </div>

          <Card className="bg-cosmic-card/70 backdrop-blur-md border-border p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6 glow-purple-text">Key Facts</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem label="Diameter" value={planet.diameter} />
              <InfoItem label="Distance from Sun" value={planet.distanceFromSun} />
              <InfoItem label="Day Length" value={planet.dayLength} />
              <InfoItem label="Year Length" value={planet.yearLength} />
              <InfoItem label="Temperature" value={planet.temperature} />
              <InfoItem label="Moons" value={planet.moons} />
              <InfoItem label="Orbit Speed" value={planet.orbitSpeed} />
            </div>
          </Card>

          <Card className="bg-cosmic-card/70 backdrop-blur-md border-border p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 glow-purple-text">About {planet.name}</h2>
            <p className="text-foreground/80 leading-relaxed">{planet.description}</p>
          </Card>

          <Card className="bg-cosmic-card/70 backdrop-blur-md border-border p-8">
            <h2 className="text-2xl font-bold mb-6 glow-purple-text text-center">Orbital Diagram</h2>
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 shadow-2xl"
                  style={{ boxShadow: "0 0 40px rgba(251, 191, 36, 0.8)" }}
                />
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="border-2 border-dashed border-primary/30 rounded-full"
                  style={{ width: "80%", height: "80%" }}
                />
              </div>
              
              <div 
                className="absolute w-8 h-8 rounded-full animate-orbit"
                style={{
                  backgroundColor: planet.color,
                  boxShadow: `0 0 20px ${planet.color}`,
                  top: "50%",
                  left: "50%",
                  marginTop: "-16px",
                  marginLeft: "-16px"
                }}
              />
            </div>
            <p className="text-center text-sm text-foreground/60 mt-4">
              Simplified orbital animation (not to scale)
            </p>
          </Card>

          {planet.id === "earth" && (
            <div className="mt-8 text-center">
              <Button
                onClick={() => navigate("/moon")}
                className="bg-gradient-to-r from-cosmic-blue to-cosmic-purple hover:from-cosmic-purple hover:to-cosmic-blue text-white font-bold px-8 py-6 text-lg rounded-full shadow-2xl"
                style={{ boxShadow: "var(--glow-cyan)" }}
              >
                🌙 Explore Earth's Moon
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const InfoItem = ({ label, value }: { label: string; value: string }) => (
  <div className="border-l-2 border-primary pl-4">
    <p className="text-sm text-foreground/60 mb-1">{label}</p>
    <p className="text-lg font-semibold text-foreground">{value}</p>
  </div>
);

export default PlanetPage;

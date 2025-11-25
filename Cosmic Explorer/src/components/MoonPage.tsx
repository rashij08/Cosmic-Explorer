import { useNavigate } from "react-router-dom";
import { moonData } from "@/data/moonData";
import Starfield from "./Starfield";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";

const MoonPage = () => {
  const navigate = useNavigate();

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
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gray-300 shadow-2xl animate-float"
              style={{
                boxShadow: "0 0 60px rgba(200, 200, 200, 0.8), inset 0 0 40px rgba(255,255,255,0.5)",
                background: "radial-gradient(circle at 30% 30%, #f0f0f0, #888)"
              }}
            />
            <h1 className="text-5xl md:text-7xl font-bold mb-4 cosmic-title">
              {moonData.name}
            </h1>
            <p className="text-2xl text-foreground/70 glow-text">{moonData.tagline}</p>
          </div>

          <Card className="bg-cosmic-card/70 backdrop-blur-md border-border p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6 glow-purple-text">Key Facts</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <InfoItem label="Diameter" value={moonData.diameter} />
              <InfoItem label="Distance from Earth" value={moonData.distanceFromEarth} />
              <InfoItem label="Orbital Period" value={moonData.orbitalPeriod} />
              <InfoItem label="Surface Area" value={moonData.surfaceArea} />
              <InfoItem label="Mass" value={moonData.mass} />
              <InfoItem label="Gravity" value={moonData.gravity} />
              <InfoItem label="Temperature" value={moonData.temperature} />
            </div>
          </Card>

          <Card className="bg-cosmic-card/70 backdrop-blur-md border-border p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 glow-purple-text">About the Moon</h2>
            <p className="text-foreground/80 leading-relaxed">{moonData.about}</p>
          </Card>

          <Card className="bg-cosmic-card/70 backdrop-blur-md border-border p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 glow-purple-text">Formation</h2>
            <p className="text-foreground/80 leading-relaxed">{moonData.formation}</p>
          </Card>

          <Card className="bg-cosmic-card/70 backdrop-blur-md border-border p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4 glow-purple-text">Lunar Phases</h2>
            <div className="space-y-3">
              {moonData.phases.map((phase, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <p className="text-foreground/80">{phase}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-cosmic-card/70 backdrop-blur-md border-border p-8">
            <h2 className="text-2xl font-bold mb-6 glow-purple-text text-center">Moon Orbiting Earth</h2>
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="w-20 h-20 rounded-full shadow-2xl"
                  style={{
                    background: "radial-gradient(circle at 30% 30%, #4A90E2, #2E5F8F)",
                    boxShadow: "0 0 40px rgba(74, 144, 226, 0.6)"
                  }}
                />
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div 
                  className="border-2 border-dashed border-primary/30 rounded-full"
                  style={{ width: "85%", height: "85%" }}
                />
              </div>
              
              <div 
                className="absolute w-8 h-8 rounded-full animate-orbit"
                style={{
                  background: "radial-gradient(circle at 30% 30%, #f0f0f0, #888)",
                  boxShadow: "0 0 20px rgba(200, 200, 200, 0.8)",
                  top: "50%",
                  left: "50%",
                  marginTop: "-16px",
                  marginLeft: "-16px",
                  animationDuration: "10s"
                }}
              />
            </div>
            <p className="text-center text-sm text-foreground/60 mt-4">
              The Moon orbits Earth every 27.3 days (animation simplified)
            </p>
          </Card>

          <div className="mt-8 text-center">
            <Button
              onClick={() => navigate("/planet/earth")}
              variant="outline"
              className="bg-cosmic-card/50 backdrop-blur-sm border-primary hover:bg-primary/20"
            >
              🌍 Back to Earth
            </Button>
          </div>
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

export default MoonPage;

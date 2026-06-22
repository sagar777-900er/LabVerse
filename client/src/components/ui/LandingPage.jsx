import React from "react";
import { Zap, BookOpen, Users } from "lucide-react";
import RadialOrbitalTimeline from "./radial-orbital-timeline";

const timelineData = [
  {
    id: "simulation",
    title: "Simulation",
    date: "System Core",
    content: "Enter the real-time physics sandbox. Experiment with interactive models, test formulas, and analyze particle behaviors.",
    category: "Sandbox",
    icon: Zap,
    relatedIds: ["library"],
    status: "in-progress",
    energy: 95,
  },
  {
    id: "library",
    title: "Library",
    date: "Data Vault",
    content: "Access previous experiments, load saved configurations, and explore the global scientific repository.",
    category: "Storage",
    icon: BookOpen,
    relatedIds: ["simulation", "multiplayer"],
    status: "completed",
    energy: 60,
  },
  {
    id: "multiplayer",
    title: "Multiplayer",
    date: "Network",
    content: "Join a shared session to collaborate with other researchers. Synchronize experiments and chat in real-time.",
    category: "Connectivity",
    icon: Users,
    relatedIds: ["simulation"],
    status: "pending",
    energy: 80,
  },
];

export default function LandingPage({ onNavigate }) {
  // Pass the ID to onNavigate which is mapped to your App.jsx views
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Optional Top Title Header overlay */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none">
        <h1 className="text-4xl font-black text-white tracking-widest drop-shadow-lg">
          L A B V E R S E
        </h1>
        <p className="text-white/60 tracking-[0.2em] text-sm mt-2">
          SELECT YOUR MODULE
        </p>
      </div>

      <RadialOrbitalTimeline 
        timelineData={timelineData} 
        onActionClick={onNavigate} 
      />
    </div>
  );
}
"use client";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { fastingService } from "@/services/fastingService";
import { Timer, Play, Square, History } from "lucide-react";

export default function FastingPage() {
  const { user } = useAuth();
  const [activeFast, setActiveFast] = useState<any>(null);
  const [elapsedTime, setElapsedTime] = useState("00:00:00");

  const fetchActiveFast = async () => {
    if (user) {
      const fast = await fastingService.getActiveFast(user.uid);
      setActiveFast(fast);
    }
  };

  useEffect(() => {
    fetchActiveFast();
  }, [user]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (activeFast) {
      interval = setInterval(() => {
        const start = new Date(activeFast.startTime).getTime();
        const now = new Date().getTime();
        const diff = now - start;

        const h = Math.floor(diff / 3600000).toString().padStart(2, "0");
        const m = Math.floor((diff % 3600000) / 60000).toString().padStart(2, "0");
        const s = Math.floor((diff % 60000) / 1000).toString().padStart(2, "0");
        setElapsedTime(`${h}:${m}:${s}`);
      }, 1000);
    } else {
      setElapsedTime("00:00:00");
    }
    return () => clearInterval(interval);
  }, [activeFast]);

  const handleStart = async () => {
    if (user) {
      await fastingService.startFast(user.uid, "16h");
      fetchActiveFast();
    }
  };

  const handleEnd = async () => {
    if (activeFast) {
      await fastingService.endFast(activeFast.id, activeFast.startTime);
      setActiveFast(null);
      alert("Jejum encerrado e registrado!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 p-8 text-black">
      <div className="max-w-2xl mx-auto text-center">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Controle de Jejum</h1>
          <p className="text-gray-600">Monitore seu tempo de descanso digestivo</p>
        </header>

        <div className="bg-white p-12 rounded-3xl shadow-xl border border-gray-100 flex flex-col items-center">
          <div className={`w-48 h-48 rounded-full border-8 flex items-center justify-center mb-8 transition-colors ${activeFast ? 'border-green-500 animate-pulse' : 'border-gray-200'}`}>
            <span className="text-4xl font-black font-mono">{elapsedTime}</span>
          </div>

          {!activeFast ? (
            <button 
              onClick={handleStart}
              className="flex items-center gap-2 bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-700 active:scale-95 transition-all shadow-lg"
            >
              <Play fill="currentColor" /> Iniciar Jejum
            </button>
          ) : (
            <button 
              onClick={handleEnd}
              className="flex items-center gap-2 bg-red-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-red-600 active:scale-95 transition-all shadow-lg"
            >
              <Square fill="currentColor" /> Encerrar Jejum
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
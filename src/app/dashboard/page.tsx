"use client";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { mealService } from "@/services/mealService";
import { fastingService } from "@/services/fastingService";
import { Utensils, Timer, LayoutDashboard, PlusCircle, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { authService } from "@/services/authService";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [totalCalories, setTotalCalories] = useState(0);
  const [isFasting, setIsFasting] = useState(false);
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const loadDashboard = async () => {
      if (!user) return;

      const meals = await mealService.getMeals(user.uid);
      
      // 1. Calorias de Hoje
      const todayStr = new Date().toLocaleDateString();
      const todaySum = meals
        .filter((m: any) => new Date(m.date || m.createdAt?.seconds * 1000).toLocaleDateString() === todayStr)
        .reduce((acc: number, curr: any) => acc + Number(curr.calories || 0), 0);
      setTotalCalories(todaySum);

      // 2. Dados para o Gráfico (Últimos 7 dias)
      const last7Days = [...Array(7)].map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        return d.toLocaleDateString();
      }).reverse();

      const formattedData = last7Days.map(dateStr => {
        const daySum = meals
          .filter((m: any) => new Date(m.date || m.createdAt?.seconds * 1000).toLocaleDateString() === dateStr)
          .reduce((acc: number, curr: any) => acc + Number(curr.calories || 0), 0);
        return { 
          day: dateStr.split('/')[0] + '/' + dateStr.split('/')[1], 
          calories: daySum 
        };
      });
      setChartData(formattedData);

      // 3. Status de Jejum
      const fast = await fastingService.getActiveFast(user.uid);
      setIsFasting(!!fast);
    };

    loadDashboard();
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 flex text-black font-sans">
      {/* Sidebar Lateral */}
      <aside className="w-64 bg-white border-r hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-8">
          <h2 className="text-2xl font-black text-green-600 flex items-center gap-2">
             <div className="w-8 h-8 bg-green-600 rounded-lg" /> AppSaúde
          </h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <button onClick={() => router.push('/dashboard')} className="w-full flex items-center gap-3 p-4 bg-green-50 text-green-700 rounded-2xl font-bold">
            <LayoutDashboard size={20} /> Dashboard
          </button>
          <button onClick={() => router.push('/meals')} className="w-full flex items-center gap-3 p-4 text-gray-500 hover:bg-gray-50 rounded-2xl transition-all">
            <Utensils size={20} /> Refeições
          </button>
          <button onClick={() => router.push('/fasting')} className="w-full flex items-center gap-3 p-4 text-gray-500 hover:bg-gray-50 rounded-2xl transition-all">
            <Timer size={20} /> Jejum
          </button>
        </nav>
        <div className="p-4 border-t">
          <button onClick={async () => { await authService.logout(); router.push('/login'); }} className="w-full flex items-center gap-3 p-4 text-red-500 hover:bg-red-50 rounded-2xl font-bold transition-all">
            <LogOut size={20} /> Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-10">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Meu Resumo</h1>
            <p className="text-gray-500 font-medium">Bem-vindo ao seu painel de saúde.</p>
          </div>
          <button 
            onClick={() => router.push('/meals')}
            className="flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-green-700 transition-all shadow-lg shadow-green-200 active:scale-95"
          >
            <PlusCircle size={20} /> Nova Refeição
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
                <Utensils size={24} />
              </div>
              <h3 className="font-bold text-gray-700">Calorias de Hoje</h3>
            </div>
            <p className="text-6xl font-black">{totalCalories} <span className="text-xl font-medium text-gray-400">kcal</span></p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
            <div className="flex items-center gap-4 mb-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isFasting ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                <Timer size={24} />
              </div>
              <h3 className="font-bold text-gray-700">Status de Jejum</h3>
            </div>
            <div className="flex items-center justify-between">
              <p className={`text-3xl font-black ${isFasting ? 'text-green-600' : 'text-gray-400'}`}>
                {isFasting ? "EM JEJUM" : "ALIMENTANDO"}
              </p>
              <button onClick={() => router.push('/fasting')} className="bg-gray-100 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-200 transition-all">
                Ver Timer
              </button>
            </div>
          </div>
        </div>

        {/* Gráfico Semanal */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="mb-6">
            <h3 className="text-xl font-bold text-gray-800">Consumo Semanal</h3>
            <p className="text-sm text-gray-400">Calorias registradas nos últimos 7 dias</p>
          </div>
        </div>
      </main>
    </div>
  );
}
"use client";
import MealForm from "@/components/meals/MealForm";
import MealTable from "@/components/meals/MealTable";
import { useRouter } from "next/navigation";
import { ArrowLeft, Utensils } from "lucide-react";

export default function MealsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 text-black">
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho de Navegação */}
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.push("/dashboard")}
              className="p-2 hover:bg-white rounded-full transition-all shadow-sm border border-transparent hover:border-gray-200"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2">
                <Utensils className="text-blue-600" /> Refeições
              </h1>
              <p className="text-gray-500">Gerencie seu consumo diário de calorias</p>
            </div>
          </div>
        </header>

        {/* Grid de Conteúdo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Coluna do Formulário (Lado Esquerdo) */}
          <div className="lg:col-span-4">
            <div className="sticky top-8">
              <MealForm />
            </div>
          </div>

          {/* Coluna da Tabela (Lado Direito) */}
          <div className="lg:col-span-8">
            <MealTable />
          </div>
        </div>
      </div>
    </div>
  );
}
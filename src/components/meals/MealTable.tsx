"use client";
import { useEffect, useState } from "react";
import { mealService } from "@/services/mealService";
import { useAuth } from "@/context/AuthContext";
import { Trash2 } from "lucide-react"; // Ícone para excluir

export default function MealTable() {
  const { user } = useAuth();
  const [meals, setMeals] = useState<any[]>([]);

  const loadMeals = async () => {
    if (user) {
      const data = await mealService.getMeals(user.uid);
      setMeals(data);
    }
  };

  useEffect(() => {
    loadMeals();
  }, [user]);

  const handleDelete = async (id: string) => {
    if (confirm("Tem certeza que deseja excluir este registro?")) {
      await mealService.deleteMeal(id);
      loadMeals(); // Recarrega a lista
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border text-black">
      <h2 className="text-xl font-bold mb-4">Histórico de Refeições</h2>
      <div className="space-y-4">
        {meals.length === 0 ? (
          <p className="text-gray-500">Nenhuma refeição registrada.</p>
        ) : (
          meals.map((meal) => (
            <div key={meal.id} className="flex justify-between items-center p-3 border-b hover:bg-gray-50">
              <div>
                <p className="font-semibold">{meal.description}</p>
                <p className="text-xs text-gray-500">{meal.meal_type} • {meal.calories} kcal</p>
              </div>
              <button 
                onClick={() => handleDelete(meal.id)}
                className="text-red-500 hover:text-red-700 p-2"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
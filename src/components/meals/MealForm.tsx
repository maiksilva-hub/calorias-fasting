"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { mealSchema, MealForm as MealType } from "@/validations/mealSchema";
import { mealService } from "@/services/mealService";
import { useAuth } from "@/context/AuthContext";

export default function MealForm() {
  const { user } = useAuth();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<MealType>({
    resolver: zodResolver(mealSchema)
  });

  const onSubmit = async (data: MealType) => {
    if (!user) return alert("Você precisa estar logado!");
    try {
      await mealService.addMeal(user.uid, data);
      alert("Refeição registrada com sucesso!");
      reset(); // Limpa o formulário
    } catch (error) {
      console.error(error);
      alert("Erro ao salvar refeição.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-lg shadow-sm border text-black">
      <h2 className="text-xl font-bold mb-4">Registrar Alimento</h2>
      
      <div>
        <label className="block text-sm font-medium">Descrição</label>
        <input {...register("description")} className="w-full p-2 border rounded" placeholder="Ex: Frango grelhado e arroz" />
        {errors.description && <p className="text-red-500 text-xs">{errors.description.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium">Calorias (kcal)</label>
          <input type="number" {...register("calories", { valueAsNumber: true })} className="w-full p-2 border rounded" />
          {errors.calories && <p className="text-red-500 text-xs">{errors.calories.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Tipo</label>
          <select {...register("meal_type")} className="w-full p-2 border rounded">
            <option value="café">Café da Manhã</option>
            <option value="almoço">Almoço</option>
            <option value="lanche">Lanche</option>
            <option value="jantar">Jantar</option>
            <option value="ceia">Ceia</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium">Data e Hora</label>
        <input type="datetime-local" {...register("date")} className="w-full p-2 border rounded" />
        {errors.date && <p className="text-red-500 text-xs">{errors.date.message}</p>}
      </div>

      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 font-bold">
        Salvar Refeição
      </button>
    </form>
  );
}
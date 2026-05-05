import { z } from "zod";

export const mealSchema = z.object({
  description: z.string().min(3, "A descrição deve ter pelo menos 3 caracteres"),
  calories: z.number().positive("As calorias devem ser um número positivo"),
  meal_type: z.enum(["café", "almoço", "lanche", "jantar", "ceia"]),
  date: z.string().min(1, "A data e hora são obrigatórias"),
});

export type MealForm = z.infer<typeof mealSchema>;
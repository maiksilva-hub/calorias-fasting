import { z } from "zod";

export const authSchema = z.object({
  email: z.string().email("Insira um e-mail valido"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
});

export type AuthForm = z.infer<typeof authSchema>;
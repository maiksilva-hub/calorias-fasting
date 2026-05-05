"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authSchema, AuthForm } from "@/validations/authSchema";
import { authService } from "@/services/authService";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<AuthForm>({
    resolver: zodResolver(authSchema)
  });

  const onSubmit = async (data: AuthForm) => {
    try {
      await authService.register(data.email, data.password);
      alert("Conta criada com sucesso!");
      router.push("/login");
    } catch (error: any) {
      alert("Erro ao cadastrar: " + error.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-green-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        <form 
          onSubmit={handleSubmit(onSubmit)} 
          className="bg-white p-10 rounded-2xl shadow-xl border border-gray-100 flex flex-col"
        >
          <header className="mb-8 text-center">
            <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
              <UserPlus size={24} />
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Criar Conta</h1>
            <p className="text-gray-500 text-sm">Comece hoje a monitorar sua alimentação</p>
          </header>
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">E-mail</label>
              <input 
                {...register("email")} 
                placeholder="seu@email.com" 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-black focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" 
              />
              {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Senha</label>
              <input 
                {...register("password")} 
                type="password" 
                placeholder="Mínimo 6 caracteres" 
                className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg text-black focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" 
              />
              {errors.password && <p className="text-red-500 text-xs mt-1 font-medium">{errors.password.message}</p>}
            </div>

            <button 
              type="submit" 
              className="w-full bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 active:scale-95 transition-all shadow-md hover:shadow-lg mt-4"
            >
              Finalizar Cadastro
            </button>
          </div>

          <footer className="mt-8 text-center border-t pt-6">
            <p className="text-gray-600 text-sm">
              Já tem uma conta?{" "}
              <Link href="/login" className="text-blue-600 font-bold hover:underline">
                Faça login
              </Link>
            </p>
          </footer>
        </form>
      </div>
    </div>
  );
}
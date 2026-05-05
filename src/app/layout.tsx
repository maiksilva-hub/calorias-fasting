import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        <AuthProvider>
          <main className="min-h-screen">
            {children}
          </main>
          <footer className="p-4 text-center text-sm text-gray-500 border-t">
            Aviso: Esta aplicação é um exercício acadêmico e não substitui orientação médica ou nutricional.
          </footer>
        </AuthProvider>

        // Adicione isso dentro do body, antes do {children}
<nav className="p-4 bg-blue-600 text-white flex gap-4">
  <a href="/dashboard">Dashboard</a>
  <a href="/meals">Refeições</a>
  <a href="/fasting">Jejum</a>
</nav>

      </body>
    </html>
  );
}
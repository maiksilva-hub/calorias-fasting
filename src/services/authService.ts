import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  sendPasswordResetEmail 
} from "firebase/auth";
import { auth } from "@/lib/firebase";

export const authService = {
  // Cadastro (Requisito 1.1)
  register: (email: string, pass: string) => createUserWithEmailAndPassword(auth, email, pass),
  
  // Login (Requisito 1.2)
  login: (email: string, pass: string) => signInWithEmailAndPassword(auth, email, pass),
  
  // Logout
  logout: () => signOut(auth),
  
  // Recuperação de senha (Requisito 1.3)
  resetPassword: (email: string) => sendPasswordResetEmail(auth, email)
};
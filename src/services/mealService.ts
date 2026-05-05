import { db } from "@/lib/firebase";
import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  where, 
  deleteDoc, 
  doc, 
  updateDoc 
} from "firebase/firestore";

export const mealService = {
  // Criar registro (Requisito 2.1)
  addMeal: (userId: string, mealData: any) => {
    return addDoc(collection(db, "meals"), { ...mealData, userId, createdAt: new Date() });
  },

  // Listar registros do usuário (Requisito 2.2)
  getMeals: async (userId: string) => {
    const q = query(collection(db, "meals"), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  },

  // Excluir registro (Requisito 2.4)
  deleteMeal: (id: string) => deleteDoc(doc(db, "meals", id)),
};
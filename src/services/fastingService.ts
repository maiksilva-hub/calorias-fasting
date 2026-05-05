import { db } from "@/lib/firebase";
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  updateDoc, 
  doc, 
  limit,
  orderBy
} from "firebase/firestore";

export const fastingService = {
  // Iniciar um jejum (Requisito 4.1)
  startFast: (userId: string, plannedType: string) => {
    return addDoc(collection(db, "fastings"), {
      userId,
      startTime: new Date().toISOString(),
      endTime: null,
      status: "active",
      typePlanned: plannedType,
    });
  },

  // Buscar o jejum ativo (Para saber se o timer deve estar rodando)
  getActiveFast: async (userId: string) => {
    const q = query(
      collection(db, "fastings"), 
      where("userId", "==", userId),
      where("status", "==", "active"),
      limit(1)
    );
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) return null;
    return { id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() };
  },

  // Encerrar o jejum (Requisito 4.2)
  endFast: async (fastingId: string, startTime: string) => {
    const endTime = new Date().toISOString();
    const durationMs = new Date(endTime).getTime() - new Date(startTime).getTime();
    const durationMinutes = Math.floor(durationMs / 60000);

    return updateDoc(doc(db, "fastings", fastingId), {
      endTime,
      durationMinutes,
      status: "completed"
    });
  }
};
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";

export const getProviders = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "providers"));

    const providers = [];

    querySnapshot.forEach((doc) => {
      providers.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return providers;
  } catch (error) {
    console.log(error);
    return [];
  }
};

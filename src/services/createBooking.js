import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/config";

/**
 * Creates a new booking record in the Firestore 'bookings' collection.
 * Saves matched provider details, dynamic pricing quote, and timestamp.
 */
export const createBooking = async (bookingData) => {
  try {
    const docRef = await addDoc(collection(db, "bookings"), {
      ...bookingData,
      createdAt: new Date(),
      status: "confirmed"
    });
    console.log("Firestore Booking created successfully with ID: ", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error writing booking to Firestore: ", error);
    return null;
  }
};

// src/api/firestoreQueries.ts
import type { DocumentData } from "firebase/firestore";
import { collection, getDocs, addDoc, doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";

// Define a Listing type
export interface Listing {
  id?: string;
  title: string;
  description: string;
  imageUrl?: string;
  createdAt?: Date;
}

// Get all listings
export const getListings = async (): Promise<Listing[]> => {
  const snapshot = await getDocs(collection(db, "listings"));
  return snapshot.docs.map(
    (doc) =>
      ({
        id: doc.id,
        ...doc.data(),
      } as Listing)
  );
};

// Get single listing by ID
export const getListingById = async (id: string): Promise<Listing> => {
  const docRef = doc(db, "listings", id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) throw new Error("Listing not found");
  return { id: docSnap.id, ...docSnap.data() } as Listing;
};

// Add a new listing
export const addListing = async (listing: Listing): Promise<string> => {
  const docRef = await addDoc(
    collection(db, "listings"),
    listing as DocumentData
  );
  return docRef.id;
};

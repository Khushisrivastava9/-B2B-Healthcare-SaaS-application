import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  Query,
} from 'firebase/firestore';
import { db } from './firebase';
import { Patient } from '@/lib/redux/slices/patientsSlice';

const COLLECTION_NAME = 'patients';

export const patientsService = {
  async getPatients(userId: string): Promise<Patient[]> {
    const q: Query = query(collection(db, COLLECTION_NAME), where('userId', '==', userId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    } as Patient));
  },

  async addPatient(userId: string, patientData: Omit<Patient, 'id'>) {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      userId,
      ...patientData,
      createdAt: new Date(),
    });
    return { id: docRef.id, ...patientData } as Patient;
  },

  async updatePatient(patientId: string, patientData: Partial<Patient>) {
    const docRef = doc(db, COLLECTION_NAME, patientId);
    await updateDoc(docRef, {
      ...patientData,
      updatedAt: new Date(),
    });
  },

  async deletePatient(patientId: string) {
    const docRef = doc(db, COLLECTION_NAME, patientId);
    await deleteDoc(docRef);
  },

  async searchPatients(userId: string, searchTerm: string): Promise<Patient[]> {
    const allPatients = await patientsService.getPatients(userId);
    return allPatients.filter(
      (patient) =>
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  },
};

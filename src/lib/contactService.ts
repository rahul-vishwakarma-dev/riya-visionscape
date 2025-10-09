import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  Timestamp 
} from 'firebase/firestore';
import { db } from './firebase';

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: Timestamp;
}

export interface ContactSubmission extends ContactFormData {
  id: string;
}

// Submit contact form
export const submitContactForm = async (formData: Omit<ContactFormData, 'timestamp'>) => {
  try {
    const docRef = await addDoc(collection(db, 'contacts'), {
      ...formData,
      timestamp: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error submitting contact form:', error);
    throw error;
  }
};

// Get all contact submissions
export const getContactSubmissions = async (): Promise<ContactSubmission[]> => {
  try {
    const q = query(collection(db, 'contacts'), orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as ContactSubmission[];
  } catch (error) {
    console.error('Error getting contact submissions:', error);
    throw error;
  }
};

// Delete contact submission
export const deleteContactSubmission = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'contacts', id));
  } catch (error) {
    console.error('Error deleting contact submission:', error);
    throw error;
  }
};

// Delete multiple contact submissions
export const deleteMultipleContactSubmissions = async (ids: string[]) => {
  try {
    const deletePromises = ids.map(id => deleteDoc(doc(db, 'contacts', id)));
    await Promise.all(deletePromises);
  } catch (error) {
    console.error('Error deleting multiple contact submissions:', error);
    throw error;
  }
};

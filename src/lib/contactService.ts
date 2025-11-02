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
  projectId?: string;
  projectTitle?: string;
}

export interface ContactSubmission extends ContactFormData {
  id: string;
}

// Submit contact form
export const submitContactForm = async (formData: Omit<ContactFormData, 'timestamp'>) => {
  try {
    console.log('Submitting contact form:', formData);
    const docRef = await addDoc(collection(db, 'contactSubmissions'), {
      ...formData,
      timestamp: Timestamp.now()
    });
    console.log('Contact form submitted successfully with ID:', docRef.id);
    return docRef.id;
  } catch (error: any) {
    console.error('Error submitting contact form:', error);
    
    // Provide more specific error messages
    if (error?.code === 'permission-denied') {
      throw new Error('Permission denied. Please check Firestore security rules.');
    } else if (error?.code === 'unavailable') {
      throw new Error('Firestore is unavailable. Please check your internet connection.');
    } else if (error?.code === 'failed-precondition') {
      throw new Error('Firestore database not initialized. Please enable Firestore in Firebase Console.');
    } else if (error?.message?.includes('400') || error?.code === 'invalid-argument') {
      throw new Error('Invalid request. Please check your Firebase configuration and ensure Firestore is enabled.');
    }
    
    throw error;
  }
};

// Get all contact submissions
export const getContactSubmissions = async (): Promise<ContactSubmission[]> => {
  try {
    console.log('Fetching contact submissions...');
    const q = query(collection(db, 'contactSubmissions'), orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    
    console.log('Query snapshot:', querySnapshot);
    console.log('Number of documents:', querySnapshot.docs.length);
    
    const submissions = querySnapshot.docs.map(doc => {
      const data = doc.data();
      console.log('Document data:', data);
      return {
        id: doc.id,
        name: data.name || '',
        email: data.email || '',
        subject: data.subject || '',
        message: data.message || '',
        projectId: data.projectId,
        projectTitle: data.projectTitle,
        timestamp: data.timestamp
      } as ContactSubmission;
    });
    
    console.log('Processed submissions:', submissions);
    return submissions;
  } catch (error) {
    console.error('Error getting contact submissions:', error);
    throw error;
  }
};

// Delete contact submission
export const deleteContactSubmission = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'contactSubmissions', id));
  } catch (error) {
    console.error('Error deleting contact submission:', error);
    throw error;
  }
};

// Delete multiple contact submissions
export const deleteMultipleContactSubmissions = async (ids: string[]) => {
  try {
    const deletePromises = ids.map(id => deleteDoc(doc(db, 'contactSubmissions', id)));
    await Promise.all(deletePromises);
  } catch (error) {
    console.error('Error deleting multiple contact submissions:', error);
    throw error;
  }
};

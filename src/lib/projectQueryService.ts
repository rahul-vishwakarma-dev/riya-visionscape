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

export interface ProjectQueryData {
  name: string;
  email: string;
  message: string;
  projectId: string;
  projectTitle: string;
  timestamp: Timestamp;
}

export interface ProjectQuerySubmission extends ProjectQueryData {
  id: string;
}

// Submit project query
export const submitProjectQuery = async (formData: Omit<ProjectQueryData, 'timestamp'>) => {
  try {
    console.log('Submitting project query:', formData);
    const docRef = await addDoc(collection(db, 'contactSubmissions'), {
      ...formData,
      timestamp: Timestamp.now()
    });
    console.log('Project query submitted successfully with ID:', docRef.id);
    return docRef.id;
  } catch (error: any) {
    console.error('Error submitting project query:', error);
    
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

// Get all project queries
export const getProjectQueries = async (): Promise<ProjectQuerySubmission[]> => {
  try {
    console.log('Fetching project queries...');
    const q = query(collection(db, 'contactSubmissions'), orderBy('timestamp', 'desc'));
    const querySnapshot = await getDocs(q);
    
    console.log('Project query snapshot:', querySnapshot);
    console.log('Number of project query documents:', querySnapshot.docs.length);
    
    const queries = querySnapshot.docs.map(doc => {
      const data = doc.data();
      console.log('Project query document data:', data);
      return {
        id: doc.id,
        name: data.name || '',
        email: data.email || '',
        message: data.message || '',
        projectId: data.projectId || '',
        projectTitle: data.projectTitle || '',
        timestamp: data.timestamp
      } as ProjectQuerySubmission;
    });
    
    console.log('Processed project queries:', queries);
    return queries;
  } catch (error) {
    console.error('Error getting project queries:', error);
    throw error;
  }
};

// Delete project query
export const deleteProjectQuery = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'contactSubmissions', id));
  } catch (error) {
    console.error('Error deleting project query:', error);
    throw error;
  }
};

// Delete multiple project queries
export const deleteMultipleProjectQueries = async (ids: string[]) => {
  try {
    const deletePromises = ids.map(id => deleteDoc(doc(db, 'contactSubmissions', id)));
    await Promise.all(deletePromises);
  } catch (error) {
    console.error('Error deleting multiple project queries:', error);
    throw error;
  }
};

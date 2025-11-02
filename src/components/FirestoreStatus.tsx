import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export const FirestoreStatus = () => {
  const [status, setStatus] = useState<'checking' | 'connected' | 'error'>('checking');
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(() => {
    const checkConnection = async () => {
      try {
        // Try to read from Firestore - this will fail if database doesn't exist
        const testCollection = collection(db, 'contactSubmissions');
        await getDocs(testCollection);
        setStatus('connected');
      } catch (error: any) {
        setStatus('error');
        if (error?.code === 'failed-precondition' || error?.message?.includes('400')) {
          setErrorMessage('Firestore database not initialized. Please create the database in Firebase Console → Firestore Database → Data tab → Click "Add database"');
        } else if (error?.code === 'permission-denied') {
          setErrorMessage('Permission denied. Please check Firestore security rules.');
        } else {
          setErrorMessage(`Connection error: ${error?.message || 'Unknown error'}`);
        }
      }
    };

    checkConnection();
  }, []);

  if (status === 'checking') {
    return (
      <Alert className="mb-4">
        <Loader2 className="h-4 w-4 animate-spin" />
        <AlertTitle>Checking Firestore Connection</AlertTitle>
        <AlertDescription>Verifying database connection...</AlertDescription>
      </Alert>
    );
  }

  if (status === 'error') {
    return (
      <Alert variant="destructive" className="mb-4">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Firestore Connection Error</AlertTitle>
        <AlertDescription>{errorMessage}</AlertDescription>
      </Alert>
    );
  }

  return (
    <Alert className="mb-4 border-green-500 bg-green-500/10">
      <CheckCircle2 className="h-4 w-4 text-green-500" />
      <AlertTitle className="text-green-500">Firestore Connected</AlertTitle>
      <AlertDescription>Database connection successful!</AlertDescription>
    </Alert>
  );
};


import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, logEvent, Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyB0l_0YFzQb9OAnP1QaDcXRhkOB3DHBwto",
  authDomain: "mynewportfolio-7fccb.firebaseapp.com",
  projectId: "mynewportfolio-7fccb",
  storageBucket: "mynewportfolio-7fccb.firebasestorage.app",
  messagingSenderId: "963001882923",
  appId: "1:963001882923:web:67737b47b98af588688d6e",
  measurementId: "G-YL78WJVYPN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Test Firestore connection
export const testFirestoreConnection = async () => {
  try {
    const { collection, getDocs } = await import('firebase/firestore');
    const testCollection = collection(db, '_test');
    await getDocs(testCollection);
    return true;
  } catch (error) {
    console.error('Firestore connection test failed:', error);
    return false;
  }
};

// Initialize Analytics
let analytics: Analytics | null = null;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

// Analytics helper functions
export const trackPageView = (pageName: string, pageTitle?: string) => {
  if (analytics) {
    logEvent(analytics, 'page_view', {
      page_title: pageTitle || pageName,
      page_location: window.location.href,
      page_path: window.location.pathname,
    });
  }
};

export const trackButtonClick = (buttonName: string, location: string) => {
  if (analytics) {
    logEvent(analytics, 'button_click', {
      button_name: buttonName,
      location: location,
      timestamp: new Date().toISOString(),
    });
  }
};

export const trackProjectView = (projectId: string, projectName: string) => {
  if (analytics) {
    logEvent(analytics, 'project_view', {
      project_id: projectId,
      project_name: projectName,
      timestamp: new Date().toISOString(),
    });
  }
};

export const trackFormSubmission = (formType: string, success: boolean) => {
  if (analytics) {
    logEvent(analytics, 'form_submission', {
      form_type: formType,
      success: success,
      timestamp: new Date().toISOString(),
    });
  }
};

export const trackSocialClick = (platform: string, link: string) => {
  if (analytics) {
    logEvent(analytics, 'social_click', {
      platform: platform,
      link: link,
      timestamp: new Date().toISOString(),
    });
  }
};

export const trackDownload = (fileName: string, fileType: string) => {
  if (analytics) {
    logEvent(analytics, 'file_download', {
      file_name: fileName,
      file_type: fileType,
      timestamp: new Date().toISOString(),
    });
  }
};

export const trackSectionView = (sectionName: string) => {
  if (analytics) {
    logEvent(analytics, 'section_view', {
      section_name: sectionName,
      timestamp: new Date().toISOString(),
    });
  }
};

export const trackTimeSpent = (pageName: string, timeInSeconds: number) => {
  if (analytics) {
    logEvent(analytics, 'time_spent', {
      page_name: pageName,
      duration_seconds: timeInSeconds,
      timestamp: new Date().toISOString(),
    });
  }
};

export const trackUserEngagement = (action: string, value?: number) => {
  if (analytics) {
    logEvent(analytics, 'user_engagement', {
      engagement_action: action,
      engagement_value: value,
      timestamp: new Date().toISOString(),
    });
  }
};

// Get user demographics from browser/device
const getUserDemographics = () => {
  if (typeof window === 'undefined') return {};
  
  return {
    user_agent: navigator.userAgent,
    language: navigator.language,
    platform: navigator.platform,
    screen_width: window.screen.width,
    screen_height: window.screen.height,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    referrer: document.referrer || 'direct',
  };
};

// Enhanced project query tracking with user demographics
export const trackProjectQuery = (projectId: string, projectTitle: string, userEmail?: string) => {
  if (analytics) {
    logEvent(analytics, 'project_query', {
      project_id: projectId,
      project_title: projectTitle,
      user_email: userEmail || 'anonymous',
      ...getUserDemographics(),
      timestamp: new Date().toISOString(),
    });
  }
};

// Enhanced contact form submission tracking with demographics
export const trackContactSubmission = (formType: string, success: boolean, userEmail?: string, subject?: string) => {
  if (analytics) {
    logEvent(analytics, 'contact_submission', {
      form_type: formType,
      success: success,
      user_email: userEmail || 'anonymous',
      subject: subject || 'none',
      ...getUserDemographics(),
      timestamp: new Date().toISOString(),
    });
  }
};

// Track user session start with demographics
export const trackSessionStart = () => {
  if (analytics) {
    logEvent(analytics, 'session_start', {
      ...getUserDemographics(),
      timestamp: new Date().toISOString(),
    });
  }
};

export { analytics };
export default app;

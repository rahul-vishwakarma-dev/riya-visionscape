import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, logEvent, Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyDFGIKKUKt1swYQHOsTmF3EzjGdm9Wc9eU",
  authDomain: "riya-portfolio-analytics.firebaseapp.com",
  projectId: "riya-portfolio-analytics",
  storageBucket: "riya-portfolio-analytics.firebasestorage.app",
  messagingSenderId: "789939322935",
  appId: "1:789939322935:web:13c1a0403801536a77bfb2",
  measurementId: "G-JMC0VDVED8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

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

export { analytics };
export default app;

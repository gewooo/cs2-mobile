import { Redirect } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { useState, useEffect } from 'react';

// Track if splash has been shown
let hasShownSplash = false;

export default function Index() {
  const { isAuthenticated } = useAuth();
  const [showSplash, setShowSplash] = useState(!hasShownSplash);

  useEffect(() => {
    if (!hasShownSplash) {
      hasShownSplash = true;
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, []);

  // Show splash screen only on first load
  if (showSplash) {
    return <Redirect href="/splash" />;
  }

  // If not authenticated, go to auth
  if (!isAuthenticated) {
    return <Redirect href="/auth" />;
  }

  // If authenticated, go to tabs (home)
  return <Redirect href="/(tabs)" />;
}

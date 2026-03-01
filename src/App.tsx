import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './contexts/AuthContext';
import AuthScreen from './screens/AuthScreen';
import Home from './Home';


function AppContent() {
  const { isAuthenticated } = useAuth();
  const [showContent, setShowContent] = useState(false);
  const [currentView, setCurrentView] = useState<'auth' | 'home'>(isAuthenticated ? 'home' : 'auth');

  useEffect(() => {
    // Fade out first
    setShowContent(false);
    
    // Then change view and fade in
    const timeout = setTimeout(() => {
      setCurrentView(isAuthenticated ? 'home' : 'auth');
      setShowContent(true);
    }, 200);

    return () => clearTimeout(timeout);
  }, [isAuthenticated]);

  // Initial mount
  useEffect(() => {
    setShowContent(true);
  }, []);

  return (
    <div
      className="transition-all duration-300 ease-in-out"
      style={{
        opacity: showContent ? 1 : 0,
        transform: showContent ? 'scale(1)' : 'scale(0.98)',
      }}
    >
      {currentView === 'home' ? <Home /> : <AuthScreen />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './contexts/AuthContext';
import AuthScreen from './screens/AuthScreen';
import Home from './Home';


function AppContent() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) {
    return <Home />;
  }
  return <AuthScreen />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

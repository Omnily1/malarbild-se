import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { applyGlobalStyles } from './styles/globalStyles';
import { designSystem } from './styles/designSystem';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import AIText from './pages/AIText';
import AIPhoto from './pages/AIPhoto';
import WordArt from './pages/WordArt';
import Directory from './pages/Directory';
import Pricing from './pages/Pricing';
import Profile from './pages/Profile';
import ColoringPage from './pages/ColoringPage';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';

function App() {
  useEffect(() => {
    applyGlobalStyles();
  }, []);

  return (
    <Router>
      <div style={{ 
        minHeight: '100vh', 
        backgroundColor: designSystem.colors.background,
        fontFamily: designSystem.typography.fontFamily.primary,
        display: 'flex',
        flexDirection: 'column'
      }}>
        <Navigation />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ai/text" element={<AIText />} />
            <Route path="/ai/photo" element={<AIPhoto />} />
            <Route path="/ai/word-art" element={<WordArt />} />
            <Route path="/directory" element={<Directory />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/color/:id" element={<ColoringPage />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            
            {/* Auth routes (placeholders) */}
            <Route path="/auth/signup" element={<AuthPlaceholder type="signup" />} />
            <Route path="/auth/login" element={<AuthPlaceholder type="login" />} />
            <Route path="/contact" element={<ContactPlaceholder />} />
            
            {/* Detail page placeholder */}
            <Route path="/page/:slug" element={<DetailPlaceholder />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

// Placeholder components for routes not yet implemented
const AuthPlaceholder = ({ type }) => (
  <div style={{ 
    maxWidth: '400px', 
    margin: '4rem auto', 
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    textAlign: 'center'
  }}>
    <h2 style={{ marginBottom: '1rem' }}>
      {type === 'signup' ? 'Skapa konto' : 'Logga in'}
    </h2>
    <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
      {type === 'signup' 
        ? 'Här kommer registreringsformuläret att finnas'
        : 'Här kommer inloggningsformuläret att finnas'
      }
    </p>
    <div style={{
      padding: '1rem',
      backgroundColor: '#f3f4f6',
      borderRadius: '0.375rem',
      fontSize: '0.875rem',
      color: '#6b7280'
    }}>
      🚧 Under utveckling
    </div>
  </div>
);

const ContactPlaceholder = () => (
  <div style={{ 
    maxWidth: '600px', 
    margin: '4rem auto', 
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    textAlign: 'center'
  }}>
    <h2 style={{ marginBottom: '1rem' }}>Kontakta oss</h2>
    <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
      Här kommer ett kontaktformulär att finnas för support och allmänna frågor.
    </p>
    <div style={{
      padding: '1rem',
      backgroundColor: '#f3f4f6',
      borderRadius: '0.375rem',
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '1rem'
    }}>
      🚧 Under utveckling
    </div>
    <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
      Kontakta oss just nu på: <strong>support@målarbild.se</strong>
    </p>
  </div>
);

const DetailPlaceholder = () => (
  <div style={{ 
    maxWidth: '800px', 
    margin: '2rem auto', 
    padding: '2rem',
    backgroundColor: 'white',
    borderRadius: '0.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  }}>
    <h1 style={{ marginBottom: '1rem' }}>Målarbild detaljer</h1>
    <p style={{ color: '#6b7280', marginBottom: '2rem' }}>
      Här kommer detaljvyn för enskilda målarbilder att finnas, med förhandsvisning, 
      nedladdningsknappar och relaterade bilder.
    </p>
    <div style={{
      padding: '1rem',
      backgroundColor: '#f3f4f6',
      borderRadius: '0.375rem',
      fontSize: '0.875rem',
      color: '#6b7280',
      textAlign: 'center'
    }}>
      🚧 Under utveckling
    </div>
  </div>
);

export default App;
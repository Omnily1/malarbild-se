import React from 'react';
import { Link } from 'react-router-dom';
import { designSystem, componentStyles } from '../styles/designSystem';

const Navigation = () => {
  return (
    <nav style={{
      background: designSystem.gradients.surface,
      boxShadow: designSystem.shadows.lg,
      padding: `${designSystem.spacing.lg} 0`,
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backdropFilter: 'blur(10px)',
      borderBottom: `1px solid ${designSystem.colors.primary[100]}`
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: `0 ${designSystem.spacing.xl}`
      }}>
        {/* Logo */}
        <Link to="/" style={{
          fontSize: designSystem.typography.fontSize.xl,
          fontWeight: designSystem.typography.fontWeight.extrabold,
          fontFamily: designSystem.typography.fontFamily.heading,
          background: designSystem.gradients.primary,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textDecoration: 'none',
          transition: 'all 0.2s ease'
        }}>
          Målarbild.se
        </Link>

        {/* Main Navigation */}
        <div style={{
          display: 'flex',
          gap: designSystem.spacing.md,
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <Link to="/" style={linkStyle}>Hem</Link>
          <Link to="/ai/text" style={linkStyle}>AI Text</Link>
          <Link to="/ai/photo" style={linkStyle}>AI Foto</Link>
          <Link to="/directory" style={linkStyle}>Katalog</Link>
          <Link to="/color/demo" style={linkStyle}>🎨 Färgläggning</Link>
          <Link to="/pricing" style={linkStyle}>Priser</Link>
          <Link 
            to="/profile" 
            style={{
              ...componentStyles.button.primary,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: designSystem.spacing.xs,
              fontSize: designSystem.typography.fontSize.xs,
              padding: `${designSystem.spacing.xs} ${designSystem.spacing.md}`
            }}
          >
            👤 Profil
          </Link>
        </div>
      </div>
    </nav>
  );
};

const linkStyle = {
  color: designSystem.colors.neutral[700],
  textDecoration: 'none',
  fontWeight: designSystem.typography.fontWeight.medium,
  fontSize: designSystem.typography.fontSize.sm,
  fontFamily: designSystem.typography.fontFamily.primary,
  transition: 'all 0.2s ease',
  position: 'relative',
  padding: `${designSystem.spacing.xs} ${designSystem.spacing.sm}`,
  borderRadius: designSystem.borderRadius.md,
};

export default Navigation;
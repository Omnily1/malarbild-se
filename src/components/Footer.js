import React from 'react';
import { Link } from 'react-router-dom';
import { designSystem } from '../styles/designSystem';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      background: designSystem.gradients.surface,
      borderTop: `1px solid ${designSystem.colors.neutral[200]}`,
      padding: `${designSystem.spacing['4xl']} ${designSystem.spacing.xl} ${designSystem.spacing['2xl']}`,
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: designSystem.spacing['2xl'],
          marginBottom: designSystem.spacing['2xl']
        }}>
          {/* Company Info */}
          <div>
            <h3 style={{
              fontSize: designSystem.typography.fontSize.lg,
              fontWeight: designSystem.typography.fontWeight.bold,
              fontFamily: designSystem.typography.fontFamily.heading,
              background: designSystem.gradients.primary,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: designSystem.spacing.lg
            }}>
              Målarbild.se
            </h3>
            <p style={{
              fontSize: designSystem.typography.fontSize.sm,
              color: designSystem.colors.neutral[600],
              lineHeight: designSystem.typography.lineHeight.relaxed,
              marginBottom: designSystem.spacing.md
            }}>
              Skapa fantastiska målarbilder med AI. 
              Perfekt för barn och vuxna!
            </p>
            <p style={{
              fontSize: designSystem.typography.fontSize.sm,
              color: designSystem.colors.neutral[500],
              fontWeight: designSystem.typography.fontWeight.medium
            }}>
              🇸🇪 Byggt i Sverige med kärlek
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{
              fontSize: designSystem.typography.fontSize.base,
              fontWeight: designSystem.typography.fontWeight.semibold,
              color: designSystem.colors.neutral[800],
              marginBottom: designSystem.spacing.lg
            }}>
              Snabblänkar
            </h4>
            <nav style={{
              display: 'flex',
              flexDirection: 'column',
              gap: designSystem.spacing.sm
            }}>
              <Link to="/" style={footerLinkStyle}>Hem</Link>
              <Link to="/directory" style={footerLinkStyle}>Katalog</Link>
              <Link to="/color/demo" style={footerLinkStyle}>Färgläggning</Link>
              <Link to="/pricing" style={footerLinkStyle}>Priser</Link>
              <Link to="/faq" style={footerLinkStyle}>FAQ</Link>
            </nav>
          </div>

          {/* AI Tools */}
          <div>
            <h4 style={{
              fontSize: designSystem.typography.fontSize.base,
              fontWeight: designSystem.typography.fontWeight.semibold,
              color: designSystem.colors.neutral[800],
              marginBottom: designSystem.spacing.lg
            }}>
              AI-verktyg
            </h4>
            <nav style={{
              display: 'flex',
              flexDirection: 'column',
              gap: designSystem.spacing.sm
            }}>
              <Link to="/ai/text" style={footerLinkStyle}>✨ Text till målarbild</Link>
              <Link to="/ai/photo" style={footerLinkStyle}>📸 Foto till målarbild</Link>
              <Link to="/ai/word-art" style={footerLinkStyle}>🎨 Ordkonst</Link>
            </nav>
          </div>

          {/* Legal & Support */}
          <div>
            <h4 style={{
              fontSize: designSystem.typography.fontSize.base,
              fontWeight: designSystem.typography.fontWeight.semibold,
              color: designSystem.colors.neutral[800],
              marginBottom: designSystem.spacing.lg
            }}>
              Support & Juridik
            </h4>
            <nav style={{
              display: 'flex',
              flexDirection: 'column',
              gap: designSystem.spacing.sm
            }}>
              <Link to="/privacy" style={footerLinkStyle}>Integritetspolicy</Link>
              <Link to="/terms" style={footerLinkStyle}>Användarvillkor</Link>
              <Link to="/contact" style={footerLinkStyle}>Kontakt</Link>
              <a href="mailto:support@målarbild.se" style={footerLinkStyle}>
                support@målarbild.se
              </a>
            </nav>
          </div>
        </div>

        {/* Bottom Section */}
        <div style={{
          borderTop: `1px solid ${designSystem.colors.neutral[200]}`,
          paddingTop: designSystem.spacing.xl,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: designSystem.spacing.lg
        }}>
          <p style={{
            fontSize: designSystem.typography.fontSize.sm,
            color: designSystem.colors.neutral[500],
            margin: 0
          }}>
            © {currentYear} Målarbild.se. Alla rättigheter förbehållna.
          </p>
          
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: designSystem.spacing.lg
          }}>
            {/* Trust Badges */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: designSystem.spacing.sm,
              fontSize: designSystem.typography.fontSize.sm,
              color: designSystem.colors.neutral[600]
            }}>
              <span>🔒 GDPR-kompatibel</span>
              <span>•</span>
              <span>🛡️ Barnvänlig</span>
              <span>•</span>
              <span>🇪🇺 EU-data</span>
            </div>
          </div>
        </div>

        {/* Extra Small Text */}
        <div style={{
          marginTop: designSystem.spacing.lg,
          textAlign: 'center'
        }}>
          <p style={{
            fontSize: designSystem.typography.fontSize.xs,
            color: designSystem.colors.neutral[400],
            margin: 0,
            fontStyle: 'italic'
          }}>
            Skapad med ❤️ för att inspirera kreativitet hos barn och vuxna
          </p>
        </div>
      </div>
    </footer>
  );
};

const footerLinkStyle = {
  color: designSystem.colors.neutral[600],
  textDecoration: 'none',
  fontSize: designSystem.typography.fontSize.sm,
  fontFamily: designSystem.typography.fontFamily.primary,
  transition: 'color 0.2s ease',
  ':hover': {
    color: designSystem.colors.primary[500]
  }
};

export default Footer;
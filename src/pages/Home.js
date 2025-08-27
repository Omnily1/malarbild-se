import React from 'react';
import { Link } from 'react-router-dom';
import { designSystem, componentStyles, getHeadingStyle, getTextStyle } from '../styles/designSystem';

const Home = () => {
  return (
    <div style={{
      fontFamily: designSystem.typography.fontFamily.primary,
      backgroundColor: designSystem.colors.background
    }}>
      {/* Hero Section */}
      <section style={{
        background: designSystem.gradients.subtle,
        padding: `${designSystem.spacing['4xl']} ${designSystem.spacing.xl}`,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: `radial-gradient(circle, ${designSystem.colors.primary[100]} 0%, transparent 70%)`,
          opacity: 0.3,
          pointerEvents: 'none'
        }} />
        
        <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative' }}>
          <h1 style={{
            ...getHeadingStyle('5xl', 'extrabold'),
            background: designSystem.gradients.primary,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            marginBottom: designSystem.spacing.lg,
            lineHeight: designSystem.typography.lineHeight.tight
          }}>
            Skapa Fantastiska Målarbilder med AI
          </h1>
          <p style={{
            ...getTextStyle('lg', 'medium'),
            color: designSystem.colors.neutral[600],
            marginBottom: designSystem.spacing['2xl'],
            maxWidth: '700px',
            margin: `0 auto ${designSystem.spacing['2xl']}`,
            lineHeight: designSystem.typography.lineHeight.relaxed
          }}>
            Förvandla text, foton och idéer till vackra målarbilder. Perfekt för barn och vuxna att uppleva kreativitetens magi!
          </p>
          <div style={{ 
            display: 'flex', 
            gap: designSystem.spacing.lg, 
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <Link to="/ai/text" style={{
              ...componentStyles.button.primary,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: designSystem.spacing.xs,
              fontSize: designSystem.typography.fontSize.base
            }}>
              ✨ Börja Gratis
            </Link>
            <Link to="/directory" style={{
              ...componentStyles.button.secondary,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: designSystem.spacing.xs,
              fontSize: designSystem.typography.fontSize.base
            }}>
              🎨 Prova utan konto
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ 
        padding: `${designSystem.spacing['4xl']} ${designSystem.spacing.xl}`,
        backgroundColor: designSystem.colors.surface
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            ...getHeadingStyle('3xl', 'bold'),
            textAlign: 'center',
            marginBottom: designSystem.spacing['3xl'],
            color: designSystem.colors.neutral[800]
          }}>
            Kraftfulla Funktioner
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: designSystem.spacing['2xl']
          }}>
            <FeatureCard 
              icon="✍️"
              title="Text→målarbild"
              description="Skriv en beskrivning, få en målarbild"
              gradient={designSystem.gradients.primary}
            />
            <FeatureCard 
              icon="📸"
              title="Foto→målarbild"
              description="Konvertera foton till linjegrafik"
              gradient={designSystem.gradients.secondary}
            />
            <FeatureCard 
              icon="🎨"
              title="Namn/Ord"
              description="Skapa dekorativ text som målarbild"
              gradient={designSystem.gradients.accent}
            />
            <FeatureCard 
              icon="🖥️"
              title="Online-färgläggning"
              description="Färglägg direkt i webbläsaren"
              gradient={designSystem.gradients.primary}
            />
            <FeatureCard 
              icon="📚"
              title="Bokgenerator"
              description="Skapa hela sagoböcker att måla"
              gradient={designSystem.gradients.secondary}
            />
            <FeatureCard 
              icon="🖨️"
              title="Hög kvalitet"
              description="Utskrift i professionell kvalitet"
              gradient={designSystem.gradients.accent}
            />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section style={{ 
        background: designSystem.gradients.subtle, 
        padding: `${designSystem.spacing['4xl']} ${designSystem.spacing.xl}`
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            ...getHeadingStyle('3xl', 'bold'),
            textAlign: 'center',
            marginBottom: designSystem.spacing['3xl'],
            color: designSystem.colors.neutral[800]
          }}>
            Så Enkelt Funkar Det
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: designSystem.spacing['2xl']
          }}>
            <StepCard 
              number="1"
              title="Skriv eller Ladda upp"
              description="Beskriv vad du vill ha eller ladda upp ett foto"
            />
            <StepCard 
              number="2"
              title="AI Genererar"
              description="Vår avancerade AI skapar din unika målarbild på sekunder"
            />
            <StepCard 
              number="3"
              title="Ladda ned & Färglägg"
              description="Spara som PDF/PNG eller färglägg direkt online"
            />
          </div>
        </div>
      </section>

      {/* Example Gallery */}
      <section style={{ 
        padding: `${designSystem.spacing['4xl']} ${designSystem.spacing.xl}`,
        backgroundColor: designSystem.colors.surface
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{
            ...getHeadingStyle('3xl', 'bold'),
            textAlign: 'center',
            marginBottom: designSystem.spacing['3xl'],
            color: designSystem.colors.neutral[800]
          }}>
            Inspirerande Exempel
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: designSystem.spacing.lg
          }}>
            {Array.from({length: 8}, (_, i) => (
              <div key={i} style={{
                background: designSystem.gradients.surface,
                aspectRatio: '3/4',
                borderRadius: designSystem.borderRadius.lg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: designSystem.colors.neutral[500],
                cursor: 'pointer',
                boxShadow: designSystem.shadows.md,
                transition: 'all 0.3s ease',
                border: `1px solid ${designSystem.colors.neutral[200]}`,
                fontSize: designSystem.typography.fontSize.sm,
                fontFamily: designSystem.typography.fontFamily.primary
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = designSystem.shadows.xl;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = designSystem.shadows.md;
              }}>
                🎨 Exempel {i + 1}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Teaser */}
      <section style={{ 
        background: designSystem.gradients.subtle, 
        padding: `${designSystem.spacing['4xl']} ${designSystem.spacing.xl}`
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            ...getHeadingStyle('3xl', 'bold'),
            marginBottom: designSystem.spacing['2xl'],
            color: designSystem.colors.neutral[800]
          }}>
            Välj Din Perfekta Plan
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: designSystem.spacing['2xl']
          }}>
            <div style={{
              ...componentStyles.card.base,
              textAlign: 'center'
            }}>
              <h3 style={{
                ...getHeadingStyle('xl', 'semibold'),
                marginBottom: designSystem.spacing.lg,
                color: designSystem.colors.neutral[800]
              }}>
                Gratis
              </h3>
              <p style={{
                ...getTextStyle('base', 'medium'),
                color: designSystem.colors.neutral[600],
                marginBottom: designSystem.spacing.sm
              }}>
                5 krediter/månad
              </p>
              <p style={{
                ...getTextStyle('sm', 'normal'),
                color: designSystem.colors.neutral[500]
              }}>
                Perfekt för att testa våra verktyg
              </p>
            </div>
            <div style={{
              ...componentStyles.card.base,
              textAlign: 'center',
              border: `3px solid transparent`,
              background: `${componentStyles.card.base.background}, ${designSystem.gradients.primary}`,
              backgroundOrigin: 'border-box',
              backgroundClip: 'content-box, border-box',
              position: 'relative'
            }}>
              <div style={{
                position: 'absolute',
                top: '-12px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: designSystem.gradients.primary,
                color: 'white',
                padding: `${designSystem.spacing.xs} ${designSystem.spacing.lg}`,
                borderRadius: designSystem.borderRadius.full,
                fontSize: designSystem.typography.fontSize.xs,
                fontWeight: designSystem.typography.fontWeight.semibold,
                fontFamily: designSystem.typography.fontFamily.primary
              }}>
                MEST POPULÄR
              </div>
              <h3 style={{
                ...getHeadingStyle('xl', 'semibold'),
                marginBottom: designSystem.spacing.lg,
                background: designSystem.gradients.primary,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Premium
              </h3>
              <p style={{
                ...getTextStyle('base', 'medium'),
                color: designSystem.colors.neutral[600],
                marginBottom: designSystem.spacing.sm
              }}>
                99 SEK/månad
              </p>
              <p style={{
                ...getTextStyle('sm', 'normal'),
                color: designSystem.colors.neutral[500]
              }}>
                Obegränsat + alla premium funktioner
              </p>
            </div>
          </div>
          <Link to="/pricing" style={{
            ...componentStyles.button.primary,
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: designSystem.spacing.xs,
            marginTop: designSystem.spacing['2xl'],
            fontSize: designSystem.typography.fontSize.base
          }}>
            💎 Se alla priser
          </Link>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, gradient }) => (
  <div style={{
    ...componentStyles.card.base,
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = 'translateY(-4px)';
    e.currentTarget.style.boxShadow = designSystem.shadows.xl;
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = componentStyles.card.base.boxShadow;
  }}>
    {/* Gradient accent */}
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: '4px',
      background: gradient,
      borderRadius: `${designSystem.borderRadius.lg} ${designSystem.borderRadius.lg} 0 0`
    }} />
    
    <div style={{ 
      fontSize: designSystem.typography.fontSize['4xl'], 
      marginBottom: designSystem.spacing.lg,
      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
    }}>
      {icon}
    </div>
    <h3 style={{
      ...getHeadingStyle('lg', 'semibold'),
      marginBottom: designSystem.spacing.sm,
      color: designSystem.colors.neutral[800]
    }}>
      {title}
    </h3>
    <p style={{
      ...getTextStyle('sm', 'normal'),
      color: designSystem.colors.neutral[600],
      lineHeight: designSystem.typography.lineHeight.relaxed
    }}>
      {description}
    </p>
  </div>
);

const StepCard = ({ number, title, description }) => (
  <div style={{ 
    textAlign: 'center', 
    padding: designSystem.spacing.lg
  }}>
    <div style={{
      width: '4rem',
      height: '4rem',
      background: designSystem.gradients.primary,
      color: 'white',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: `0 auto ${designSystem.spacing.lg}`,
      fontSize: designSystem.typography.fontSize.xl,
      fontWeight: designSystem.typography.fontWeight.bold,
      fontFamily: designSystem.typography.fontFamily.heading,
      boxShadow: designSystem.shadows.lg
    }}>
      {number}
    </div>
    <h3 style={{
      ...getHeadingStyle('lg', 'semibold'),
      marginBottom: designSystem.spacing.sm,
      color: designSystem.colors.neutral[800]
    }}>
      {title}
    </h3>
    <p style={{
      ...getTextStyle('sm', 'normal'),
      color: designSystem.colors.neutral[600],
      lineHeight: designSystem.typography.lineHeight.relaxed
    }}>
      {description}
    </p>
  </div>
);

export default Home;
import React from 'react';
import { designSystem, componentStyles, getHeadingStyle, getTextStyle } from '../styles/designSystem';

// Page Layout Component
export const PageLayout = ({ children, title, description, background }) => (
  <div style={{
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${designSystem.spacing['2xl']} ${designSystem.spacing.xl}`,
    fontFamily: designSystem.typography.fontFamily.primary,
    backgroundColor: background || designSystem.colors.background,
    minHeight: '100vh'
  }}>
    {title && (
      <div style={{ textAlign: 'center', marginBottom: designSystem.spacing['3xl'] }}>
        <h1 style={{
          ...getHeadingStyle('4xl', 'extrabold'),
          marginBottom: designSystem.spacing.lg,
          background: designSystem.gradients.primary,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          {title}
        </h1>
        {description && (
          <p style={{
            ...getTextStyle('lg', 'medium'),
            color: designSystem.colors.neutral[600],
            maxWidth: '700px',
            margin: '0 auto',
            lineHeight: designSystem.typography.lineHeight.relaxed
          }}>
            {description}
          </p>
        )}
      </div>
    )}
    {children}
  </div>
);

// Card Component
export const Card = ({ children, hover = true, gradient, className, style, ...props }) => (
  <div
    {...props}
    className={className}
    style={{
      ...componentStyles.card.base,
      position: 'relative',
      overflow: 'hidden',
      cursor: hover ? 'pointer' : 'default',
      transition: 'all 0.3s ease',
      ...style
    }}
    onMouseEnter={hover ? (e) => {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = designSystem.shadows.xl;
    } : undefined}
    onMouseLeave={hover ? (e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = componentStyles.card.base.boxShadow;
    } : undefined}
  >
    {gradient && (
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '4px',
        background: gradient,
        borderRadius: `${designSystem.borderRadius.lg} ${designSystem.borderRadius.lg} 0 0`
      }} />
    )}
    {children}
  </div>
);

// Button Component
export const Button = ({ children, variant = 'primary', size = 'md', ...props }) => {
  const sizeStyles = {
    sm: { 
      padding: `${designSystem.spacing.xs} ${designSystem.spacing.md}`,
      fontSize: designSystem.typography.fontSize.xs 
    },
    md: { 
      padding: `${designSystem.spacing.sm} ${designSystem.spacing.xl}`,
      fontSize: designSystem.typography.fontSize.sm 
    },
    lg: { 
      padding: `${designSystem.spacing.md} ${designSystem.spacing['2xl']}`,
      fontSize: designSystem.typography.fontSize.base 
    }
  };

  return (
    <button
      {...props}
      style={{
        ...componentStyles.button[variant],
        ...sizeStyles[size],
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        border: 'none',
        borderRadius: designSystem.borderRadius.md,
        fontFamily: designSystem.typography.fontFamily.primary,
        fontWeight: designSystem.typography.fontWeight.semibold,
        ...props.style
      }}
    >
      {children}
    </button>
  );
};

// Input Component
export const Input = ({ label, error, ...props }) => (
  <div style={{ marginBottom: designSystem.spacing.lg }}>
    {label && (
      <label style={{
        display: 'block',
        fontSize: designSystem.typography.fontSize.sm,
        fontWeight: designSystem.typography.fontWeight.semibold,
        marginBottom: designSystem.spacing.sm,
        color: designSystem.colors.neutral[700],
        fontFamily: designSystem.typography.fontFamily.primary
      }}>
        {label}
      </label>
    )}
    <input
      {...props}
      style={{
        ...componentStyles.input.base,
        width: '100%',
        fontFamily: designSystem.typography.fontFamily.primary,
        fontSize: designSystem.typography.fontSize.sm,
        ...props.style
      }}
    />
    {error && (
      <p style={{
        fontSize: designSystem.typography.fontSize.xs,
        color: designSystem.colors.error,
        marginTop: designSystem.spacing.xs,
        fontFamily: designSystem.typography.fontFamily.primary
      }}>
        {error}
      </p>
    )}
  </div>
);

// Section Component
export const Section = ({ children, background, padding = '4xl', ...props }) => (
  <section
    {...props}
    style={{
      background: background || designSystem.colors.surface,
      padding: `${designSystem.spacing[padding]} ${designSystem.spacing.xl}`,
      marginBottom: designSystem.spacing['2xl'],
      ...props.style
    }}
  >
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {children}
    </div>
  </section>
);

// Heading Component
export const Heading = ({ children, level = 2, align = 'left', gradient, style, ...props }) => {
  const Tag = `h${level}`;
  const levelStyles = {
    1: getHeadingStyle('4xl', 'extrabold'),
    2: getHeadingStyle('3xl', 'bold'),
    3: getHeadingStyle('2xl', 'semibold'),
    4: getHeadingStyle('xl', 'semibold'),
    5: getHeadingStyle('lg', 'medium'),
    6: getHeadingStyle('base', 'medium')
  };

  return (
    <Tag
      {...props}
      style={{
        ...levelStyles[level],
        textAlign: align,
        color: gradient ? 'transparent' : designSystem.colors.neutral[800],
        ...(gradient && {
          background: gradient,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }),
        ...style
      }}
    >
      {children}
    </Tag>
  );
};

// Text Component
export const Text = ({ children, size = 'sm', weight = 'normal', color, style, ...props }) => (
  <p
    {...props}
    style={{
      ...getTextStyle(size, weight),
      color: color || designSystem.colors.neutral[600],
      lineHeight: designSystem.typography.lineHeight.relaxed,
      margin: 0,
      ...style
    }}
  >
    {children}
  </p>
);

// Grid Component
export const Grid = ({ children, cols = 'auto-fit', minWidth = '280px', gap = '2xl', ...props }) => (
  <div
    {...props}
    style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, minmax(${minWidth}, 1fr))`,
      gap: designSystem.spacing[gap],
      ...props.style
    }}
  >
    {children}
  </div>
);

// Loading Spinner Component
export const LoadingSpinner = ({ size = 20, color = '#ffffff' }) => (
  <div style={{
    width: `${size}px`,
    height: `${size}px`,
    border: `2px solid rgba(${color === '#ffffff' ? '255,255,255' : '0,0,0'}, 0.3)`,
    borderTop: `2px solid ${color}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    display: 'inline-block'
  }} />
);

// Add keyframe animation for spinner
const style = document.createElement('style');
style.innerHTML = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;
document.head.appendChild(style);
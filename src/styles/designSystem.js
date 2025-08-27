// Design System for Målarbild.se
// Modern, colorful design with pink/magenta/orange gradients

export const designSystem = {
  // Colors
  colors: {
    // Primary gradient colors
    primary: {
      50: '#fef7ff',
      100: '#fdeeff', 
      200: '#fcddfe',
      300: '#f9bbfc',
      400: '#f589f8',
      500: '#ec4899', // Main pink
      600: '#db2777',
      700: '#be185d',
      800: '#9d174d',
      900: '#831843'
    },
    secondary: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#f97316', // Main orange
      600: '#ea580c',
      700: '#c2410c',
      800: '#9a3412',
      900: '#7c2d12'
    },
    accent: {
      50: '#fdf4ff',
      100: '#fae8ff',
      200: '#f5d0fe',
      300: '#f0abfc',
      400: '#e879f9',
      500: '#d946ef', // Magenta
      600: '#c026d3',
      700: '#a21caf',
      800: '#86198f',
      900: '#701a75'
    },
    // Neutral colors
    neutral: {
      50: '#fafafa',
      100: '#f5f5f5',
      200: '#e5e5e5',
      300: '#d4d4d4',
      400: '#a3a3a3',
      500: '#737373',
      600: '#525252',
      700: '#404040',
      800: '#262626',
      900: '#171717'
    },
    // Success, warning, error
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    // Background and surface
    background: '#fafafa',
    surface: '#ffffff',
    surfaceSecondary: '#f8fafc'
  },

  // Gradients
  gradients: {
    primary: 'linear-gradient(135deg, #ec4899 0%, #f97316 100%)',
    primaryHover: 'linear-gradient(135deg, #db2777 0%, #ea580c 100%)',
    secondary: 'linear-gradient(135deg, #d946ef 0%, #ec4899 100%)',
    accent: 'linear-gradient(135deg, #f97316 0%, #d946ef 100%)',
    subtle: 'linear-gradient(135deg, #fdf4ff 0%, #fff7ed 100%)',
    surface: 'linear-gradient(135deg, #ffffff 0%, #fef7ff 100%)'
  },

  // Typography - Improved hierarchy with proper sizing
  typography: {
    fontFamily: {
      primary: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      heading: '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    fontSize: {
      xs: '0.875rem',     // 14px - minimum size for small elements
      sm: '1rem',         // 16px - body text
      base: '1.125rem',   // 18px - large body text
      lg: '1.25rem',      // 20px - small headings
      xl: '1.5rem',       // 24px - h4
      '2xl': '1.875rem',  // 30px - h3
      '3xl': '2.25rem',   // 36px - h2
      '4xl': '3rem',      // 48px - h1
      '5xl': '3.75rem',   // 60px - hero headings
      '6xl': '4.5rem'     // 72px - display headings
    },
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800
    },
    lineHeight: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.6
    }
  },

  // Spacing (rem units for responsive scaling)
  spacing: {
    xs: '0.5rem',      // 8px
    sm: '0.75rem',     // 12px
    md: '1rem',        // 16px
    lg: '1.5rem',      // 24px
    xl: '2rem',        // 32px
    '2xl': '3rem',     // 48px
    '3xl': '4rem',     // 64px
    '4xl': '6rem',     // 96px
    '5xl': '8rem'      // 128px
  },

  // Border radius
  borderRadius: {
    none: '0',
    sm: '0.375rem',    // 6px
    md: '0.5rem',      // 8px
    lg: '0.75rem',     // 12px
    xl: '1rem',        // 16px
    '2xl': '1.5rem',   // 24px
    full: '9999px'
  },

  // Shadows
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    glow: '0 0 20px rgba(236, 72, 153, 0.3)'
  },

  // Breakpoints (for reference)
  breakpoints: {
    sm: '640px',
    md: '768px', 
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  }
};

// Component styles using the design system
export const componentStyles = {
  // Button variants
  button: {
    primary: {
      background: designSystem.gradients.primary,
      color: '#ffffff',
      padding: `${designSystem.spacing.sm} ${designSystem.spacing.xl}`,
      borderRadius: designSystem.borderRadius.md,
      border: 'none',
      fontSize: designSystem.typography.fontSize.sm,
      fontWeight: designSystem.typography.fontWeight.semibold,
      fontFamily: designSystem.typography.fontFamily.primary,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      boxShadow: designSystem.shadows.md,
      ':hover': {
        background: designSystem.gradients.primaryHover,
        boxShadow: designSystem.shadows.lg,
        transform: 'translateY(-1px)'
      }
    },
    secondary: {
      background: designSystem.colors.surface,
      color: designSystem.colors.primary[500],
      border: `2px solid ${designSystem.colors.primary[500]}`,
      padding: `${designSystem.spacing.sm} ${designSystem.spacing.xl}`,
      borderRadius: designSystem.borderRadius.md,
      fontSize: designSystem.typography.fontSize.sm,
      fontWeight: designSystem.typography.fontWeight.semibold,
      fontFamily: designSystem.typography.fontFamily.primary,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      ':hover': {
        background: designSystem.colors.primary[50],
        transform: 'translateY(-1px)'
      }
    },
    ghost: {
      background: 'transparent',
      color: designSystem.colors.neutral[600],
      border: 'none',
      padding: `${designSystem.spacing.sm} ${designSystem.spacing.lg}`,
      borderRadius: designSystem.borderRadius.md,
      fontSize: designSystem.typography.fontSize.sm,
      fontWeight: designSystem.typography.fontWeight.medium,
      fontFamily: designSystem.typography.fontFamily.primary,
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      ':hover': {
        background: designSystem.colors.neutral[100],
        color: designSystem.colors.neutral[700]
      }
    }
  },

  // Card styles
  card: {
    base: {
      background: designSystem.gradients.surface,
      borderRadius: designSystem.borderRadius.lg,
      boxShadow: designSystem.shadows.md,
      padding: designSystem.spacing.xl,
      border: `1px solid ${designSystem.colors.neutral[200]}`,
      transition: 'all 0.2s ease'
    },
    hover: {
      boxShadow: designSystem.shadows.xl,
      transform: 'translateY(-2px)',
      borderColor: designSystem.colors.primary[200]
    }
  },

  // Input styles
  input: {
    base: {
      padding: `${designSystem.spacing.sm} ${designSystem.spacing.md}`,
      border: `2px solid ${designSystem.colors.neutral[300]}`,
      borderRadius: designSystem.borderRadius.md,
      fontSize: designSystem.typography.fontSize.sm,
      fontFamily: designSystem.typography.fontFamily.primary,
      transition: 'all 0.2s ease',
      ':focus': {
        outline: 'none',
        borderColor: designSystem.colors.primary[500],
        boxShadow: `0 0 0 3px ${designSystem.colors.primary[100]}`
      }
    }
  }
};

// Utility functions
export const getGradientStyle = (gradientKey) => ({
  background: designSystem.gradients[gradientKey] || designSystem.gradients.primary
});

export const getSpacingStyle = (property, size) => ({
  [property]: designSystem.spacing[size] || designSystem.spacing.md
});

export const getTextStyle = (size = 'base', weight = 'normal') => ({
  fontSize: designSystem.typography.fontSize[size],
  fontWeight: designSystem.typography.fontWeight[weight],
  fontFamily: designSystem.typography.fontFamily.primary
});

export const getHeadingStyle = (size = 'xl', weight = 'bold') => ({
  fontSize: designSystem.typography.fontSize[size],
  fontWeight: designSystem.typography.fontWeight[weight],
  fontFamily: designSystem.typography.fontFamily.heading
});
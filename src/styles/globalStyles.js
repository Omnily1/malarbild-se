// Global styles to be applied across all pages
import { designSystem } from './designSystem';

export const applyGlobalStyles = () => {
  // Create a style element and add it to the head
  const style = document.createElement('style');
  style.innerHTML = `
    * {
      box-sizing: border-box;
    }
    
    body {
      font-family: ${designSystem.typography.fontFamily.primary};
      background-color: ${designSystem.colors.background};
      margin: 0;
      padding: 0;
      line-height: ${designSystem.typography.lineHeight.normal};
      color: ${designSystem.colors.neutral[800]};
      font-size: ${designSystem.typography.fontSize.sm};
    }
    
    h1, h2, h3, h4, h5, h6 {
      font-family: ${designSystem.typography.fontFamily.heading};
      margin: 0;
      padding: 0;
    }
    
    h1 {
      font-size: ${designSystem.typography.fontSize['4xl']};
      font-weight: ${designSystem.typography.fontWeight.extrabold};
      line-height: ${designSystem.typography.lineHeight.tight};
      margin-bottom: ${designSystem.spacing.lg};
    }
    
    h2 {
      font-size: ${designSystem.typography.fontSize['3xl']};
      font-weight: ${designSystem.typography.fontWeight.bold};
      line-height: ${designSystem.typography.lineHeight.tight};
      margin-bottom: ${designSystem.spacing.md};
    }
    
    h3 {
      font-size: ${designSystem.typography.fontSize['2xl']};
      font-weight: ${designSystem.typography.fontWeight.semibold};
      line-height: ${designSystem.typography.lineHeight.normal};
      margin-bottom: ${designSystem.spacing.md};
    }
    
    h4 {
      font-size: ${designSystem.typography.fontSize.xl};
      font-weight: ${designSystem.typography.fontWeight.semibold};
      margin-bottom: ${designSystem.spacing.sm};
    }
    
    h5 {
      font-size: ${designSystem.typography.fontSize.lg};
      font-weight: ${designSystem.typography.fontWeight.medium};
      margin-bottom: ${designSystem.spacing.sm};
    }
    
    h6 {
      font-size: ${designSystem.typography.fontSize.base};
      font-weight: ${designSystem.typography.fontWeight.medium};
      margin-bottom: ${designSystem.spacing.sm};
    }
    
    p {
      font-size: ${designSystem.typography.fontSize.sm};
      line-height: ${designSystem.typography.lineHeight.relaxed};
      margin: 0 0 ${designSystem.spacing.md} 0;
    }
    
    /* Large text variant */
    .text-lg {
      font-size: ${designSystem.typography.fontSize.base};
    }
    
    /* Small text variant - but never below 14px */
    .text-sm {
      font-size: ${designSystem.typography.fontSize.xs};
    }
    
    /* Button hover effects */
    button:hover, a[role="button"]:hover {
      transform: translateY(-1px);
      transition: all 0.2s ease;
    }
    
    /* Card hover effects */
    .card:hover {
      transform: translateY(-2px);
      box-shadow: ${designSystem.shadows.xl};
      transition: all 0.3s ease;
    }
    
    /* Focus styles */
    button:focus, input:focus, textarea:focus, select:focus {
      outline: 3px solid ${designSystem.colors.primary[200]};
      outline-offset: 2px;
    }
    
    /* Smooth scrolling */
    html {
      scroll-behavior: smooth;
    }
    
    /* Custom scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
    }
    
    ::-webkit-scrollbar-track {
      background: ${designSystem.colors.neutral[100]};
      border-radius: ${designSystem.borderRadius.sm};
    }
    
    ::-webkit-scrollbar-thumb {
      background: ${designSystem.gradients.primary};
      border-radius: ${designSystem.borderRadius.sm};
    }
    
    ::-webkit-scrollbar-thumb:hover {
      background: ${designSystem.gradients.primaryHover};
    }
  `;
  
  document.head.appendChild(style);
};

// Common page container style
export const pageContainerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
  padding: `${designSystem.spacing['2xl']} ${designSystem.spacing.xl}`,
  fontFamily: designSystem.typography.fontFamily.primary,
  backgroundColor: designSystem.colors.background,
  minHeight: '100vh'
};

// Common section style
export const sectionStyle = {
  padding: `${designSystem.spacing['4xl']} ${designSystem.spacing.xl}`,
  marginBottom: designSystem.spacing['2xl']
};

// Common heading styles
export const pageHeadingStyle = {
  ...getHeadingStyle('4xl', 'extrabold'),
  textAlign: 'center',
  marginBottom: designSystem.spacing.lg,
  background: designSystem.gradients.primary,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text'
};

export const sectionHeadingStyle = {
  ...getHeadingStyle('3xl', 'bold'),
  textAlign: 'center',
  marginBottom: designSystem.spacing['3xl'],
  color: designSystem.colors.neutral[800]
};

// Common text styles
export const pageDescriptionStyle = {
  ...getTextStyle('lg', 'medium'),
  textAlign: 'center',
  color: designSystem.colors.neutral[600],
  marginBottom: designSystem.spacing['3xl'],
  maxWidth: '700px',
  margin: `0 auto ${designSystem.spacing['3xl']}`,
  lineHeight: designSystem.typography.lineHeight.relaxed
};

// Import the design system functions
import { getHeadingStyle, getTextStyle } from './designSystem';
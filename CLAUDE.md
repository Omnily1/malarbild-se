# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a minimal React application created with Create React App, displaying a simple "Hello World!" message. The project uses React 18 with modern features and is configured for both local development and Replit deployment.

## Architecture

- **Entry Point**: `src/index.js` - Creates React root and renders App component
- **Main Component**: `src/App.js` - Single functional component with inline styles
- **HTML Template**: `public/index.html` - Basic HTML template with root div
- **Replit Configuration**: `.replit` and `replit.nix` files for deployment

## Common Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App (irreversible)
npm run eject
```

## Development Notes

- Uses Create React App defaults with no additional configuration
- No routing, state management, or external styling frameworks
- Ready for immediate deployment to Replit
- Standard React 18 patterns with functional components and React.StrictMode
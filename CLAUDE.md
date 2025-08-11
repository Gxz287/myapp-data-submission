
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Quick Start

```bash
# Install dependencies
yarn install

# Start development server
yarn start

# Build for production
yarn build

# Run tests
yarn test

# Run tests with coverage
yarn test:coverage

# Format code
yarn prettier
```

## Architecture Overview

This is a **UmiJS-based** React application configured as a **Qiankun micro-frontend sub-application**. The app focuses on data management and visualization with the following structure:

### Core Framework
- **UmiJS 3.5.41** - React framework with built-in routing, build system, and dev server
- **Qiankun integration** - Configured as a micro-frontend sub-app in `src/app.js`
- **Ant Design 5.x** - UI component library
- **DvaJS** - State management via `@umijs/preset-react`

### Key Directories

- **`src/`** - Main application source
  - `layouts/` - Main layout components (sidebar navigation)
  - `pages/` - Route-based page components
  - `models/` - DvaJS state management models
  - `services/` - API service layer
  - `utils/` - Utility functions and request configuration
  - `components/` - Reusable React components

- **`config/`** - UmiJS configuration including routing
- **`mock/`** - Mock data and API endpoints for development

### Routing Structure

The application uses UmiJS conventional routing with nested layouts:

- `/` - Homepage
- `/users` - User management dashboard
- `/users/details` - System settings
- `/users/viewDataFilling` - Data viewing interface
- `/users/dataReview` - Data review workflow
- `/users/dataVerification` - Data verification tools
- `/users/statisticalAnalysis` - Analytics and reporting

### State Management

Uses DvaJS models located in `src/models/`:
- `login.js` - Authentication state and API calls
- **Base models** - Additional state management in `src/models/base/`

### Data Layer

- **HTTP Client**: Axios with interceptors in `src/utils/request.js`
- **Authentication**: Token-based with sessionStorage
- **Encryption**: SM2 cryptographic functions via `sm-crypto`
- **Mock API**: Development mock data in `mock/router.js`

### UI Components

- **Charts**: `@ant-design/charts`, `echarts`, and `d3` for data visualization
- **Editor**: `@wangeditor` for rich text editing
- **Maps**: Geographic visualization components
- **Progress tracking**: Custom progress bar and status components

### Development Tools

- **TypeScript**: Limited TypeScript support with `tsconfig.json`
- **Prettier**: Code formatting via `yarn prettier`
- **Git Hooks**: Pre-commit formatting via `lint-staged`
- **Testing**: UmiJS test runner with coverage reporting

## Common Commands

```bash
# Development workflow
yarn start          # Start dev server on localhost:8000
yarn build          # Build for production
yarn test           # Run all tests
yarn test:coverage  # Run tests with coverage report

# Code quality
yarn prettier       # Format all code files
```

## Key Configuration Files

- `config/router.js` - Application routing configuration
- `src/app.js` - Qiankun micro-frontend configuration
- `src/utils/request.js` - HTTP client setup with interceptors
- `src/layouts/index.js` - Main application layout with navigation

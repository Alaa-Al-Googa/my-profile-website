# Flutter Developer Portfolio

## Overview

This is a professional personal portfolio website for Alaa, a Flutter developer specializing in mobile app development. The application is built as a full-stack web application showcasing skills, projects, and providing a contact form for potential clients or employers. The portfolio features a modern dark theme design with gold accents and demonstrates expertise in Flutter, mobile development, and various related technologies.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional UI components
- **Theme**: Dark mode by default with custom CSS variables for colors and theming
- **Typography**: Poppins font family for modern, readable text
- **Icons**: Font Awesome for social media and skill icons
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API endpoints with JSON responses
- **Middleware**: Express middleware for JSON parsing, URL encoding, and request logging
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot reload with Vite integration for seamless development experience

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL for cloud hosting
- **Tables**: Users table for potential authentication and contacts table for form submissions
- **Validation**: Zod schemas for runtime type checking and validation

### External Dependencies
- **Database Hosting**: Neon Database (@neondatabase/serverless) for PostgreSQL hosting
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Form Handling**: React Hook Form with Zod resolvers for validation
- **Styling**: Tailwind CSS with PostCSS for utility-first styling
- **Development Tools**: Vite for fast builds and development server
- **Font Loading**: Google Fonts (Poppins) for typography
- **Icons**: Font Awesome CDN for iconography
- **Build Tools**: ESBuild for production builds and TypeScript compilation
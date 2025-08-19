# Overview

This is an AI Tool Directory web application that allows users to browse, search, and discover AI tools organized by category. The application provides a clean, modern interface for exploring various AI tools with detailed information including descriptions, pricing models, and external links.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application uses a React-based frontend with TypeScript, built on top of modern web technologies:

- **Framework**: React with Vite as the build tool and development server
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent UI components
- **State Management**: TanStack React Query for server state management and caching
- **UI Components**: Comprehensive set of accessible components using Radix UI primitives

## Backend Architecture
The backend follows a simple REST API pattern:

- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Storage**: In-memory storage with JSON file data sources (tools.json and categories.json)
- **API Design**: RESTful endpoints for tools and categories with proper error handling

## Data Storage
The application uses a simple file-based storage approach:

- **Tools Data**: Static JSON file containing AI tool information with fields for name, description, category, tags, pricing, and website
- **Categories Data**: Static JSON file with category metadata including names, descriptions, icons, and tool counts
- **Storage Layer**: Abstracted storage interface allowing for easy migration to database solutions

## Database Schema (Prepared for Future Migration)
The application is configured with Drizzle ORM for PostgreSQL:

- **ORM**: Drizzle with Zod validation schemas
- **Database**: PostgreSQL (via Neon serverless driver)
- **Schema**: Defined in shared directory for type safety across frontend and backend

## Page Structure
- **Home Page**: Search functionality, featured tools, categories grid, and recent tools showcase
- **Category Pages**: Filtered tool listings by category with search and filtering capabilities
- **Tool Detail Pages**: Comprehensive tool information with related tools suggestions
- **All Tools Page**: Complete tool listing with advanced filtering and sorting options

## Component Architecture
- **Layout Components**: Reusable header and footer components
- **Feature Components**: Tool cards, category cards, search bars, and filtering interfaces
- **UI Components**: Complete shadcn/ui component library for consistent design system
- **Modal System**: Tool detail modals for quick previews without navigation

# External Dependencies

## Core Framework Dependencies
- **React**: Frontend framework with hooks and modern patterns
- **Vite**: Build tool and development server with hot module replacement
- **Express**: Backend web framework for API routes
- **TypeScript**: Type safety across the entire application stack

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Radix UI**: Accessible component primitives for complex UI components
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI and Tailwind

## Data Management
- **TanStack React Query**: Server state management, caching, and data fetching
- **Zod**: Runtime type validation and schema definition
- **Drizzle ORM**: Type-safe ORM for database operations (configured for future use)

## Development Tools
- **Wouter**: Lightweight routing library for client-side navigation
- **date-fns**: Date manipulation and formatting utilities
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx/twMerge**: Conditional class name utilities for Tailwind CSS

## Database and Hosting
- **Neon Database**: Serverless PostgreSQL database (configured but not actively used)
- **Replit**: Development and hosting platform with integrated development tools
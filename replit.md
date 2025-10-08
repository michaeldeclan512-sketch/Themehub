# NFT Whitelist Landing Page

## Overview

This is a full-stack NFT whitelist landing page application that allows users to submit their wallet addresses for whitelist registration. The application features a playful, modern design inspired by web3 aesthetics with vibrant purple gradients. It includes a public-facing landing page for whitelist submissions and an admin dashboard for viewing all registered entries.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server, configured for fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing (Home page and Admin dashboard)

**UI Component System**
- **shadcn/ui** component library based on Radix UI primitives
- **Tailwind CSS** for utility-first styling with custom design tokens
- Design system follows "New York" style variant with custom purple gradient theme
- Components are fully accessible and follow modern React patterns with forwardRef

**State Management**
- **TanStack Query (React Query)** for server state management and data fetching
- Custom query client configured with infinite stale time and disabled auto-refetching
- Toast notifications using Radix UI Toast primitives for user feedback

**Design System**
- Custom color palette featuring vibrant purple gradients (#6C63FF to #8E44AD)
- Responsive typography using Inter/Poppins font families
- Consistent spacing system using Tailwind's 4px base unit
- Custom CSS variables for theme colors supporting both light and dark modes
- Hover and active state elevations for interactive elements

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for RESTful API endpoints
- Custom middleware for request logging with response time tracking
- Error handling middleware for consistent error responses

**API Design**
- `/api/whitelist` POST endpoint for wallet address submission with validation
- `/api/whitelist` GET endpoint for retrieving all whitelist entries
- Uses Zod schemas for runtime validation derived from database schema
- Returns appropriate HTTP status codes (200, 400, 500) with descriptive error messages

**Data Storage**
- Currently using **in-memory storage** (MemStorage class) for development
- Storage interface (IStorage) abstracts data access patterns
- Designed to be replaced with PostgreSQL using Drizzle ORM
- WhitelistEntry model includes id, wallet address, and creation timestamp

**Development Tools**
- Vite middleware integration for HMR in development mode
- Custom logging system with formatted timestamps
- Replit-specific plugins for development experience (cartographer, dev banner, runtime error overlay)

### Database Schema

**Planned PostgreSQL Schema** (via Drizzle ORM)
- `whitelist_entries` table with:
  - `id`: UUID primary key with auto-generation
  - `wallet`: Text field (unique, not null) for Ethereum wallet addresses
  - `created_at`: Timestamp with default to current time
- Schema defined in `shared/schema.ts` using Drizzle's pgTable
- Type-safe insert and select types generated from schema
- Drizzle Kit configured for migrations in PostgreSQL dialect

### External Dependencies

**UI & Styling**
- **Radix UI** component primitives (20+ components) for accessible, unstyled UI building blocks
- **Tailwind CSS** with PostCSS for utility-first styling
- **class-variance-authority** and **clsx** for dynamic className composition
- **Lucide React** for consistent icon system

**Data & Validation**
- **Drizzle ORM** for type-safe database access and migrations
- **Drizzle-Zod** for generating Zod schemas from database schema
- **Zod** for runtime type validation

**Database Connection**
- **@neondatabase/serverless** for Neon PostgreSQL serverless connections
- Connection configured via `DATABASE_URL` environment variable

**Development Dependencies**
- **tsx** for TypeScript execution in development
- **esbuild** for production server bundling
- **@vitejs/plugin-react** for React Fast Refresh support

**Form Handling**
- **React Hook Form** for performant form management
- **@hookform/resolvers** for Zod schema integration with forms

**Date Utilities**
- **date-fns** for date formatting and manipulation

**Additional UI Libraries**
- **embla-carousel-react** for carousel/slider functionality
- **recharts** for data visualization (chart components)
- **cmdk** for command palette UI pattern
- **vaul** for drawer/bottom sheet components
- **react-day-picker** for calendar/date picker functionality
- **input-otp** for OTP input fields

**Session Management** (configured but not actively used)
- **connect-pg-simple** for PostgreSQL session storage
- Available for future authentication implementation
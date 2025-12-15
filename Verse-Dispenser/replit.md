# Candy Cane Blessing Machine

## Overview

A festive, interactive web application that functions as a virtual "candy cane blessing machine." Users click on an animated candy cane machine to receive random Bible verses (NKJV). The design follows a whimsical, vintage arcade aesthetic with bold holiday theming inspired by classic gumball machines and retro neon signage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, bundled using Vite
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state and data fetching
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives with custom styling)
- **Typography**: Google Fonts (Fredoka, Merriweather, Bangers for festive display text)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (compiled with tsx for development, esbuild for production)
- **API Pattern**: RESTful JSON API with `/api` prefix
- **Data Storage**: In-memory storage using a static array of Bible verses (no database required for core functionality)

### Project Structure
```
client/          # React frontend application
  src/
    components/  # UI components (shadcn/ui)
    pages/       # Route pages (home, not-found)
    hooks/       # Custom React hooks
    lib/         # Utilities and query client
server/          # Express backend
  data/          # Static Bible verses data
shared/          # Shared TypeScript types and Zod schemas
```

### API Endpoints
- `GET /api/verse/random` - Returns a random Bible verse
- `GET /api/verse/:id` - Returns a specific verse by ID
- `GET /api/verses` - Returns all verses

### Data Model
Bible verses are stored as objects with: id, book, chapter, verse, text, and reference fields. The schema is defined using Zod in `shared/schema.ts` for runtime validation.

### Build System
- Development: Vite dev server with HMR for frontend, tsx for backend
- Production: Vite builds frontend to `dist/public`, esbuild bundles server to `dist/index.cjs`

## External Dependencies

### Database
- **Drizzle ORM**: Configured with PostgreSQL dialect (requires `DATABASE_URL` environment variable)
- **Note**: Current implementation uses in-memory storage; database integration is prepared but not actively used for verse data

### Frontend Libraries
- Radix UI primitives for accessible UI components
- Embla Carousel for carousel functionality
- React Hook Form with Zod resolver for form handling
- date-fns for date utilities

### Development Tools
- Replit-specific Vite plugins for error overlay and development banners
- PostCSS with Tailwind and Autoprefixer

### Session Management
- connect-pg-simple configured for PostgreSQL session storage (infrastructure ready)
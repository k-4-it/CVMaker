# Overview

This is a CV/Resume Builder web application designed for Arabic users. The application allows users to create professional resumes by filling out forms for personal information, work experience, education, skills, and languages. Users can choose from different templates and preview their CV in real-time. The app features a clean, modern interface with RTL (right-to-left) text direction support for Arabic content.

**Developer Information (2025):**
- Developer: Khalid Al-Bahri
- Location: OMAN - Muscat  
- Technical Support: 93320777 - 77277708
- Copyright: © 2025 منشئ السير الذاتية. جميع الحقوق محفوظة

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: Custom hooks for CV data management (`useCVData`) with local component state
- **UI Components**: Shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with RTL support and Arabic font (Tajawal) integration
- **Form Management**: React Hook Form with Zod validation schemas
- **Data Fetching**: TanStack Query (React Query) for server state management

## Backend Architecture
- **Framework**: Express.js with TypeScript
- **Development Server**: Vite dev server integration for seamless development experience
- **Storage Layer**: Abstract storage interface with in-memory implementation for development
- **API Design**: RESTful endpoints for CV CRUD operations
- **Validation**: Zod schemas shared between client and server for type safety

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema**: User and CV tables with JSON fields for flexible CV data structure
- **Development Storage**: In-memory storage implementation for rapid development
- **Migrations**: Drizzle migrations for database schema management

## Authentication and Authorization
- **Current State**: Basic user system with username/password authentication
- **Session Management**: Express sessions with PostgreSQL session store
- **Future Considerations**: Ready for user-specific CV management and access control

## External Dependencies
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **UI Components**: Radix UI primitives for accessible component foundation
- **Icons**: Lucide React for consistent iconography
- **Fonts**: Google Fonts (Tajawal) for Arabic typography
- **Development Tools**: Replit-specific plugins for enhanced development experience
- **Form Validation**: Zod for runtime type checking and validation
- **Date Handling**: date-fns for date manipulation and formatting

The architecture follows a monorepo structure with shared schemas between client and server, enabling full-stack type safety. The application is designed to be easily deployable and scalable, with clear separation of concerns between presentation, business logic, and data persistence layers.

## Recent Updates (January 2025)

### Template Expansion & Color System
- **6 Total Templates**: Classic, Modern, Creative, Professional, Minimal, Elegant
- **Color Theme System**: 8 customizable color themes (blue, green, purple, red, orange, pink, indigo, gray)
- **Dynamic Color Selection**: ColorThemeSelector component integrated into template gallery
- **Template Categories**: Organized templates by design approach with visual previews
- **RTL Support**: All templates fully support Arabic right-to-left text direction

### Data Structure Updates
- Updated CVData type to include `colorTheme` property
- Standardized skill structure with technical/soft categories
- Unified experience and education data models
- Enhanced template rendering system for color theme support
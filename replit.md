# Overview

منصة ذكية وحديثة لإنشاء السير الذاتية باللغة العربية والإنجليزية مع قوالب متنوعة وميزات احترافية تساعدك في الحصول على الوظيفة المناسبة. التطبيق يوفر واجهة سهلة الاستخدام مع دعم كامل لاتجاه النص من اليمين لليسار للمحتوى العربي ومن اليسار لليمين للإنجليزي، مع نظام دفع متكامل بالريال العماني.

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

### Mobile Optimization & UI Improvements (Latest)
- **Complete Mobile Responsiveness**: Fully optimized design for smartphones and tablets
- **Simplified Landing Page**: Removed excessive content sections for cleaner, faster loading
- **Enhanced Header Design**: Mobile-first approach with collapsible navigation elements  
- **Bottom Progress Bar**: Added mobile-friendly progress indicator for CV builder
- **Professional Footer**: Enhanced developer information display with mobile optimization
- **Fixed JavaScript Errors**: Resolved translation function issues and duplicate content

## Recent Updates (January 2025)

### Bilingual Support System
- **Complete i18n Implementation**: Full Arabic/English language support with automatic text direction switching
- **LanguageProvider Context**: Centralized language state management
- **LanguageSwitcher Component**: Real-time language toggle functionality
- **RTL/LTR Support**: Automatic text direction based on selected language
- **Comprehensive Translations**: All UI elements translated in both languages

### Registration & Payment System
- **Free User Registration**: Local account creation with username/password authentication
- **Payment Integration**: Prepared Stripe integration for 3 OMR CV downloads  
- **User Authentication**: Login/register pages with form validation
- **Payment Flow**: Dedicated payment page as final step in CV creation process
- **Database Schema**: Updated user table with payment and subscription fields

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
- User schema enhanced with registration and payment fields
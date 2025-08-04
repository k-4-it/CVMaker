# Overview

Professional CV/Resume creation platform built with Flask and Python, designed with clean architecture and modern web technologies. The platform provides an intuitive interface for creating, editing, and exporting professional resumes with various templates and customization options.

**Developer Information (2025):**
- Developer: Khalid Al-Bahri
- Location: OMAN - Muscat  
- Technical Support: 93320777 - 77277708
- Copyright: © 2025 منشئ السير الذاتية. جميع الحقوق محفوظة

# User Preferences

Preferred communication style: Simple, everyday language.
Navigation preference: No top navigation bar - user requested complete removal of header navigation containing login/register and language buttons.
Footer preference: No footer - user requested complete removal of footer section.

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

### Database Infrastructure (January 2025)
- **Full PostgreSQL Integration**: Complete database setup with Drizzle ORM
- **Enhanced Schema Design**: 6 database tables with proper relationships and constraints
  - `users`: Complete user management with authentication and payment fields
  - `cvs`: Flexible CV storage with JSON fields for dynamic content
  - `user_stats`: User activity tracking and statistics
  - `transactions`: Payment history and transaction management
  - `sessions`: Session management for user authentication
- **Advanced Storage Layer**: Comprehensive storage interface with CRUD operations
- **Password Security**: BCrypt hashing for secure password storage
- **Statistics Tracking**: Automatic CV creation and download counting

### Smart Panel Enhancement
- **Repositioned Interface**: Smart panel moved to top navigation next to user profile
- **Organized Settings**: Structured sections for quick actions, templates, colors, and export options
- **Real-time Preview**: Template and color selection with instant visual feedback
- **Export Functionality**: HTML export with download counting integration
- **User Experience**: Accessible from any page with consistent interface design

### Data Structure Updates
- Updated CVData type to include `colorTheme` property
- Standardized skill structure with technical/soft categories
- Unified experience and education data models
- Enhanced template rendering system for color theme support
- User schema enhanced with registration and payment fields
- Complete type safety with shared schemas between client and server

### Project Cleanup & Optimization (January 2025)
- **Code Cleanup**: Removed unused files (storage-old.ts, step-by-step-builder.tsx, smart-sidebar.tsx)
- **Database Schema**: Complete PostgreSQL schema with all required columns (21 columns in cvs table)
- **API Optimization**: Cleaned and standardized all API endpoints with proper error handling
- **Logout Fix**: Resolved logout redirect issue - users now properly return to landing page
- **Performance**: Streamlined codebase by removing unused routes and components
- **Type Safety**: All shared schemas properly synchronized between client and server
- **Error Handling**: Comprehensive Arabic/English error messages throughout the application

### Email-Based Password Recovery System (August 2025)
- **Database Enhancement**: Added password_reset_tokens table with secure token management
- **Email Integration**: Complete SendGrid email service with professional bilingual templates
- **Security Features**: 1-hour token expiration, one-time use tokens, secure BCrypt password hashing
- **User Interface**: Dedicated forgot-password and reset-password pages with Arabic/English support
- **API Endpoints**: Three secure endpoints for password recovery flow validation
- **User Experience**: Seamless integration with login page including "Forgot Password?" link
- **Error Handling**: Comprehensive validation and security-focused error messages

### UX Improvements & Data Authenticity (August 2025)
- **Removed All Fake Data**: Eliminated placeholder statistics, dummy view counts, and fake metrics
- **Real Statistics System**: Implemented authentic user stats from database (CVs, downloads, views)
- **Enhanced Loading States**: Added professional loading spinners and skeleton components
- **Error Boundary System**: Comprehensive error handling with user-friendly fallbacks
- **Improved Dashboard**: Enhanced home page with real-time data and better mobile responsiveness
- **Performance Optimization**: Better caching and data fetching with TanStack Query
- **UI Component Library**: Added reusable loading, error, and skeleton components
- **Responsive Design**: Mobile-first approach with improved touch interactions
- **Data Integrity**: All statistics now come from authentic database sources only

### AI-Powered Resume Section Optimizer (August 2025)
- **Advanced Template System**: Added 6 new professional templates (Executive Pro, Creative Artist, Tech Innovator, Luxury Premium, Startup Founder, Academic Scholar)
- **OpenAI Integration**: Complete OpenAI GPT-4o integration for intelligent content optimization
- **Section Optimizer**: AI-powered analysis and improvement suggestions for resume sections
- **Job Match Analyzer**: Intelligent matching analysis between resumes and job descriptions with scoring
- **Keywords Generator**: Automatic generation of relevant keywords for specific job titles and industries
- **Multilingual AI Support**: Full Arabic and English language support for AI analysis
- **Real-time Optimization**: Interactive AI panel with instant feedback and suggestions
- **Professional Scoring**: Confidence scores and improvement categorization (grammar, impact, keywords, structure, clarity)
- **Template Integration**: AI optimizer integrated directly into CV builder workflow
- **User Experience**: Toggle-able AI panel with comprehensive tabs for different optimization tools

### Enhanced Landing Page Pricing (August 2025)
- **Professional Pricing Section**: Complete redesign of pricing display with 4 distinct plans
- **Plan Variety**: Free, Monthly Subscription (2-4 OMR), Individual Template Purchase (0.8-2 OMR), Professional Writing Service (8-20 OMR)
- **Interactive Design**: Hover effects, popular plan highlighting, and professional card layouts
- **Feature Comparison**: Detailed feature lists for each pricing tier with check icons and descriptions
- **Bilingual Support**: Full Arabic/English pricing information with proper RTL/LTR text direction
- **Contact Integration**: Developer contact information (93320777 - 77277708) and location (Oman, Muscat)
- **Visual Enhancement**: Professional icons, gradients, badges, and responsive grid layout
- **Call-to-Action**: Direct links to registration, payment, and CV builder pages from pricing cards

### Flask Project Rebuild (January 2025)
- **Complete Flask Architecture**: Built new Flask application from scratch with clean project structure
  - **Flask Application**: Simple Flask app with Flask-Login authentication system
  - **Project Structure**: Organized templates/, static/ folders with proper separation
  - **Template System**: Jinja2 templates with Bootstrap 5 responsive design
  - **Static Assets**: Custom CSS/JS with professional styling and animations
- **Professional UI Framework**: Bootstrap-based interface with modern design
  - **Responsive Design**: Mobile-first approach with gradient backgrounds and card layouts
  - **Interactive Elements**: Hover effects, smooth animations, and loading states
  - **Color System**: Professional color palette with CSS custom properties
  - **Typography**: Clean typography with proper font weights and spacing
- **Authentication System**: Simple but effective user management
  - **Flask-Login Integration**: Session management with user authentication
  - **Demo Login**: Simple demo user system for testing purposes
  - **Security**: Proper session management and CSRF protection
  - **User Interface**: Clean login forms with validation feedback
- **Dashboard Interface**: Professional user dashboard with statistics
  - **Stats Cards**: Visual statistics display with gradient backgrounds
  - **Empty States**: User-friendly messages for new users
  - **Navigation**: Intuitive menu system with user dropdown
  - **Responsive Layout**: Works perfectly on all device sizes
- **Developer Information**: Updated contact and support information
  - **Developer**: Khalid Al-Bahri (OMAN - Muscat)
  - **Support**: 93320777 - 77277708
  - **Copyright**: © 2025 CV Builder
- **Modern Web Standards**: Following current best practices
  - **Package Management**: Python package installation with proper dependencies
  - **Asset Organization**: Structured CSS/JS with utility functions
  - **Error Handling**: Proper Flask error handling and user feedback
  - **Performance**: Optimized loading with CDN resources
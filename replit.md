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

### Flask Migration & Complete Platform Rebuild (August 2025)
- **Architecture Migration**: Successfully migrated from React/Express to Flask/Python architecture
  - **Flask Application**: Complete Flask app with SQLAlchemy ORM and Flask-Login authentication
  - **Database Models**: User, CV, Template, Payment models with proper relationships
  - **Blueprint Structure**: Organized routes with authentication, dashboard, and API endpoints
  - **Template System**: Jinja2 templates with Bootstrap 5 RTL support and Arabic typography
- **Professional UI Framework**: Complete Bootstrap-based interface with RTL support
  - **Responsive Design**: Mobile-first approach with professional card layouts and animations
  - **Arabic Typography**: Tajawal font integration with proper RTL text direction
  - **Interactive Elements**: Hover effects, modal dialogs, and smooth transitions
  - **Color System**: Dynamic theme colors with CSS variables and gradient backgrounds
- **Authentication System**: Comprehensive user management with flexible login options
  - **Multi-Login Support**: Username or email login with secure password hashing
  - **Session Management**: Flask-Login integration with remember me functionality
  - **Admin Panel**: Built-in admin interface for platform management
  - **User Roles**: Premium/free user tiers with feature restrictions
- **CV Builder Interface**: Professional CV creation tool with real-time preview
  - **Template Selection**: Visual template gallery with premium/free categorization
  - **Color Customization**: 8 color themes with real-time preview updates
  - **Form Validation**: Client-side and server-side validation with error handling
  - **Save/Load System**: Database persistence with automatic saving
- **Template Management**: Advanced template system with rating and usage tracking
  - **Template Categories**: Free and premium templates with pricing structure
  - **Usage Analytics**: Track template popularity and user preferences
  - **Dynamic Pricing**: Flexible pricing for individual templates and subscriptions
- **Performance Optimization**: Eliminated authentication API loops and improved loading
  - **Authentication Fix**: Resolved excessive API calls from React authentication hooks
  - **Database Optimization**: Efficient SQLAlchemy queries with proper indexing
  - **Asset Management**: Optimized CSS/JS loading with CDN integration
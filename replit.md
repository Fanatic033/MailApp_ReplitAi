# Newsletter Organizer

## Overview

This is a full-stack email management application built with React, Express.js, and PostgreSQL. The system allows users to view, organize, and prioritize newsletters through a drag-and-drop interface. It features a clean, modern UI built with shadcn/ui components and Tailwind CSS, with real-time email organization capabilities. The application supports internationalization (i18n) with English and Russian language options.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for development and production builds
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: TanStack Query for server state management
- **Drag & Drop**: React DnD with HTML5 backend for email organization
- **Routing**: Wouter for client-side routing

### Backend Architecture
- **Server**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon serverless)
- **API Design**: RESTful endpoints with proper error handling and logging
- **Data Validation**: Zod schemas for request/response validation
- **Development**: Hot module replacement with Vite integration

### Database Schema
- **Primary Entity**: Emails table with fields for sender, subject, preview, category, priority levels, read status, and timestamps
- **Priority System**: Five-tier system (high, medium, low, archive, unassigned)
- **Indexing**: Optimized for common query patterns (priority, date ranges)

### Key Features
- **Email Management**: CRUD operations for newsletter entries
- **Priority Organization**: Drag-and-drop interface for categorizing emails
- **Search & Filter**: Real-time search with priority and date-based filtering
- **Bulk Operations**: Multi-select functionality for batch updates
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Internationalization**: Multi-language support (English and Russian) with automatic language detection

### Development Setup
- **Monorepo Structure**: Client, server, and shared code organization
- **Type Safety**: Full TypeScript coverage with shared schemas
- **Hot Reload**: Development server with automatic rebuilds
- **Error Handling**: Comprehensive error boundaries and API error management

## External Dependencies

### Database & Infrastructure
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle Kit**: Database migrations and schema management
- **Connect PG Simple**: PostgreSQL session store

### UI & Styling
- **Radix UI**: Unstyled, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library
- **Class Variance Authority**: Type-safe variant-based styling
- **React i18next**: Complete internationalization framework for React

### Development & Build Tools
- **Vite**: Fast build tool and development server
- **ESBuild**: JavaScript bundler for production builds
- **PostCSS**: CSS processing with Tailwind integration
- **TypeScript**: Static type checking across the entire codebase

### State & Data Management
- **TanStack Query**: Server state synchronization and caching
- **React Hook Form**: Form state management with validation
- **Date-fns**: Date manipulation and formatting utilities
- **Zod**: Runtime type validation and schema definition
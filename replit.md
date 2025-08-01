# Kavre Educational Consultancy Website

## Overview

This is a static website for Kavre Educational Consultancy, an educational consulting company that helps students with study abroad programs. The website provides information about their services, study destinations, and allows potential students to apply for consultation.

## User Preferences

Preferred communication style: Simple, everyday language.
Logo: Use the company's official logo (KEC logo with graduation figure in blue and orange circle)
Email: kec.banepa@gmail.com
Remove Apply page: User requested removal of the Apply page from the website navigation
Facebook URL: https://www.facebook.com/people/Kavre-Educational-Consultancy/61568999369077/
Social Media: Only Facebook link (no Instagram, LinkedIn, or YouTube)
Remove year reference: Removed "serving since 2020" text

## System Architecture

### Frontend Architecture
- **Technology Stack**: Static HTML5 website with CSS and JavaScript
- **Framework**: Bootstrap 5.3.2 for responsive design and UI components
- **Architecture Pattern**: Multi-page application (MPA) with traditional server-side navigation
- **Styling**: Custom CSS combined with Bootstrap classes, using CSS custom properties for theming

### Key Technologies
- **HTML5**: Semantic markup with proper meta tags for SEO
- **CSS3**: Custom styling with CSS variables, Bootstrap integration
- **JavaScript**: Vanilla JavaScript for interactivity and form handling
- **Bootstrap 5.3.2**: Frontend framework for responsive design
- **Font Awesome 6.4.0**: Icon library
- **Google Fonts**: Poppins font family for typography

## Key Components

### Pages Structure
1. **index.html** - Homepage with hero section and overview
2. **about.html** - Company information and mission
3. **services.html** - Detailed service offerings
4. **destinations.html** - Study abroad destinations
5. **apply.html** - Application form for students
6. **contact.html** - Contact information and form

### Navigation System
- Fixed-top Bootstrap navbar with mobile-responsive hamburger menu
- Consistent navigation across all pages
- Active page highlighting
- Brand logo and company name in navbar

### Styling System
- CSS custom properties (variables) for consistent theming
- Primary color: Bootstrap blue (#0d6efd)
- Poppins font family throughout
- Responsive design with Bootstrap grid system
- Custom animations and transitions

### JavaScript Functionality
- Form validation and submission handling
- Smooth scrolling navigation
- Navbar scroll effects
- Tooltips and modals initialization
- Counter animations
- Lazy loading for images
- Mobile menu management

## Data Flow

### Static Content Flow
1. User navigates to any page via browser
2. Static HTML files served directly
3. CSS and JavaScript assets loaded from CDN and local files
4. Interactive features handled client-side with JavaScript

### Form Submission Flow
1. User fills out contact or application forms
2. JavaScript validates form data client-side
3. Form submission handled via JavaScript (likely AJAX)
4. Success/error feedback displayed to user

## External Dependencies

### CDN Resources
- **Bootstrap 5.3.2**: UI framework and responsive grid
- **Font Awesome 6.4.0**: Icon library for visual elements
- **Google Fonts**: Poppins font family for typography

### Third-party Services
- Forms likely integrate with email services or form processors
- Potential analytics integration (Google Analytics)
- Map integration for contact page (Google Maps)

## Deployment Strategy

### Static Site Hosting
- **Deployment Type**: Static site hosting (can be deployed to any web server)
- **File Structure**: Traditional multi-page website structure
- **Asset Management**: Local CSS/JS files with CDN dependencies
- **SEO Optimization**: Proper meta tags, semantic HTML, and structured content

### Hosting Options
- Can be deployed to any static hosting provider (Netlify, Vercel, GitHub Pages)
- Simple FTP upload to traditional web hosting
- No server-side processing required
- Content Delivery Network (CDN) recommended for global reach

### Performance Considerations
- Lazy loading implemented for images
- Minification recommended for production CSS/JS
- CDN usage for external libraries reduces server load
- Responsive images and proper caching headers recommended

## Development Notes

### Code Organization
- Modular CSS with custom properties for easy theming
- Separation of concerns: HTML structure, CSS styling, JS behavior
- Bootstrap integration without heavy customization
- Clean, semantic HTML with proper accessibility attributes

### Form Handling
- Client-side validation implemented
- Form submission likely requires backend integration for email processing
- CSRF protection and server-side validation recommended for production

### Browser Compatibility
- Modern browser features used (CSS custom properties, ES6+ JavaScript)
- Bootstrap ensures cross-browser compatibility for layout
- Progressive enhancement approach for JavaScript features
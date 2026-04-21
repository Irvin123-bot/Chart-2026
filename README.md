README for Citizens Charter - PGMC, AFP Laravel Application
============================================================

## Project Overview
This is a Laravel-based web application for the Citizens Charter of the Pension and Gratuity Management Center (PGMC), Armed Forces of the Philippines (AFP).

## Directory Structure

```
Chart-2026/
├── app/                          # Application code
│   ├── Http/
│   │   └── Controllers/
│   │       ├── CharterController.php    # Main controller
│   │       └── Controller.php            # Base controller
│   ├── Providers/
│   │   └── AppServiceProvider.php        # Service provider
│   ├── Services/
│   │   └── CharterService.php            # Business logic
│   └── Models/                    # Eloquent models (if needed)
├── config/                       # Configuration files
│   ├── app.php
│   ├── cache.php
│   ├── logging.php
│   └── session.php
├── database/                     # Database files
├── public/                       # Public-facing files
│   ├── css/
│   │   └── style.css            # Stylesheet
│   ├── js/
│   │   └── app.js               # Frontend application
│   ├── images/                  # Image assets
│   └── index.php                # Entry point
├── resources/
│   ├── views/
│   │   └── charter/
│   │       └── index.blade.php  # Main Blade template
├── routes/
│   └── web.php                  # Web routes
├── bootstrap/                   # Bootstrap directory
├── storage/                     # Storage directory
├── .env                         # Environment variables
├── .env.example                 # Example env file
├── composer.json                # PHP dependencies
└── README.md                    # This file
```

## Installation & Setup

### 1. Prerequisites
- PHP 8.1 or higher
- Composer
- Node.js (optional, for frontend tooling)

### 2. Install Dependencies
```bash
composer install
```

### 3. Environment Setup
```bash
cp .env.example .env
php artisan key:generate
```

### 4. Create Storage Directories
```bash
mkdir -p storage/framework/cache/data
mkdir -p storage/framework/sessions
mkdir -p storage/logs
chmod -R 775 storage bootstrap/cache
```

### 5. Copy Image Assets
Copy your image files (logo1.png, logo2.png) to the `public/images/` directory.

### 6. Run the Application
```bash
php artisan serve
```

The application will be available at `http://localhost:8000`

## Key Features

- **Service Management**: Display comprehensive pension services and procedures
- **Interactive Modals**: Click on any service to view detailed requirements and process flow
- **Responsive Design**: Mobile-friendly interface with professional styling
- **Mandate Display**: View organizational mandate, vision, mission, and service pledge
- **RESTful API**: Endpoints for retrieving service information

## API Endpoints

### Get All Services
```
GET /api/services
```

### Get Specific Service
```
GET /api/service/{id}
```

## Routes

| Method | URL | Controller | Action |
|--------|-----|-----------|--------|
| GET | / | CharterController | index |
| GET | /api/services | CharterController | getServices |
| GET | /api/service/{id} | CharterController | getService |

## Blade Templates

### resources/views/charter/index.blade.php
Main application template with header, service tables, and modals.

## CSS Classes & Styling

### Color Scheme
- Navy: `#1a2744` (--navy)
- Gold: `#c9a227` (--gold)
- Light Gold: `#e8c84a` (--gold-light)
- Red: `#b72025` (--red)
- Light Background: `#f4f6fa` (--light-bg)

### Key CSS Classes
- `.mandate-modal` - Modal for mandate/vision/mission
- `.modal` - Fullscreen service detail modal
- `.service-table` - Main service table styling
- `.process-steps` - Service process flow visualization
- `.req-table` - Requirements table

## Services Included

### Pension Services
- 36 Months Lump Sum Claims
- Direct Pension
- Posthumous Pension
- Refund of Pension
- Separation Gratuity
- Commutation of Leave Balance
- Personnel Data Maintenance
- Morale and Welfare Services

### Frontline Services
- Issuance of Certification as Pensioner
- Resumption of Pension (Multiple types)
- Transfer of Pension (Contested/Uncontested/Late)
- Own Right/Incorporation
- Restoration of Pension
- Underpayment/Overpayment Claims
- Living Status Updates
- Complaint Handling
- Unified ID Validation
- Document Receiving (RLU)

## Frontend JavaScript

Located in `public/js/app.js`:
- Service loading and table population
- Modal functionality
- API communication
- Mandate content management

## Configuration Files

### .env
- APP_NAME=Citizens Charter
- APP_ENV=local
- APP_DEBUG=true
- DB_CONNECTION=sqlite (or your preferred database)

### config/app.php
- Application name and environment settings
- Service providers and facades configuration

### config/cache.php
- Cache driver and settings
- File-based caching configuration

### config/session.php
- Session driver configuration
- Cookie settings

## Development Notes

1. **Service Data**: Currently services are defined in `CharterService.php`. For production, consider moving to database.
2. **Asset Management**: CSS and JS files are in `public/` directory. Consider using Laravel Mix for production builds.
3. **Images**: Place logo images in `public/images/` directory.
4. **Database**: The application uses SQLite by default. Configure as needed in `.env`.

## Deployment

### Production Build
```bash
composer install --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

### Web Server Configuration
Ensure your web server points to the `public` directory as the document root.

## License
AFP Citizens Charter 2026 - 7th Edition

## Support
For inquiries: Pension and Gratuity Management Center, AFP | 0966-311-5003

## Version History
- **Version 1.0** (2026) - Initial Laravel conversion from static HTML

# Changelog

All notable changes to this project will be documented in this file.

## [2.0.0] - 2024-03-15

### Added
- Modern Bootstrap 5 UI with gradient design
- Environment variables support for configuration
- Comprehensive deployment guides
- GitHub and Render deployment configuration
- Confirmation dialog before deleting notes
- Timestamps on notes
- Improved error handling
- CI/CD pipeline with GitHub Actions
- Professional README with features and tech stack

### Changed
- Upgraded Bootstrap from 4.4.1 to 5.3.0
- Updated all dependencies to latest stable versions
- Improved responsive design for mobile devices
- Better color scheme and visual hierarchy
- Enhanced form styling and validation feedback
- Updated navigation with icons

### Fixed
- **Critical**: Fixed logout functionality (was logging in instead of logging out)
- Fixed delete note endpoint to properly handle errors
- Improved form validation messages
- Fixed mobile navbar toggle
- Better error alert styling

### Security
- Added environment variable support for SECRET_KEY
- Updated dependency versions for security patches
- Added Python 3.11 compatibility

### Deprecated
- Bootstrap 4 support (replaced with Bootstrap 5)

## [1.0.0] - 2024-01-01

### Added
- Initial project setup
- User authentication (signup/login/logout)
- Create and delete notes
- SQLAlchemy database integration
- Flask-Login user session management
- Basic Bootstrap UI
- Jinja2 templating

### Features
- Secure password hashing
- User-specific notes
- Basic responsive design
- SQLite database

---

## Changelog Format

This changelog follows [Keep a Changelog](https://keepachangelog.com/).

### Categories
- **Added**: New features
- **Changed**: Changes in existing functionality
- **Deprecated**: Features soon to be removed
- **Removed**: Features removed
- **Fixed**: Bugs fixed
- **Security**: Security improvements

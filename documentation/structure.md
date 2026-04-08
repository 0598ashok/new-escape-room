# Project Structure | VaultEscape

VaultEscape follows a standardized, production-ready directory structure designed for performance, scalability, and ease of maintenance.

## 📂 Root Directory

- `index.html`: The main entry point. Provides a cinematic loader and redirects to the appropriate home page.
- `assets/`: Contains all static resources used by the template.
- `pages/`: Contains all the HTML pages of the website.
- `documentation/`: Technical guides and documentation.

## 📁 Assets Directory (`/assets`)

- `css/`: Stylesheets.
    - `style.css`: The primary design system and layout styles.
    - `dark-mode.css`: Overrides for dark theme support.
    - `rtl.css`: Layout adjustments for right-to-left languages.
- `js/`: JavaScript files.
    - `main.js`: Core website logic, dynamic data rendering, and interactions.
    - `dashboard.js`: Logic specific to the user and admin dashboards.
    - `plugins/`: Locally hosted third-party libraries (e.g., Lucide, ScrollReveal).
- `images/`: Optimized image assets.
    - `hero/`: Large background and hero section images.
    - `content/`: Images used within pages, blogs, and room details.
    - `ui/`: Branding assets like logos, favicons, and UI elements.
- `fonts/`: Locally hosted web fonts (Inter and Playfair Display).

## 📄 Pages Directory (`/pages`)

- `index.html`: Home Page 1 (Editorial Style).
- `index-2.html`: Home Page 2 (Cinematic Style).
- `about.html`: Our Story and Founder biography.
- `services.html`: List of available escape rooms.
- `service-details.html`: Detailed view for individual rooms.
- `blog.html`: News and articles index.
- `blog-details.html`: Individual article view.
- `contact.html`: Booking and contact information.
- `dashboard-user.html`: Client portal for bookings and rewards.
- `dashboard-admin.html`: Management interface for room operations.
- `login.html` & `signup.html`: Authentication templates.
- `404.html`: Custom error page.
- `coming-soon.html`: Placeholder for future features.

---
© 2026 VaultEscape. Built for the ultimate adventure.

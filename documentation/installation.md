# Installation Guide | VaultEscape

VaultEscape is a lightweight HTML template that does not require a complex build process. Follow these steps to get it running.

## 💻 Local Development

1. **Extract the Files**: Download and extract the VaultEscape ZIP file to your local machine.
2. **Open in Browser**: You can view the template by opening `pages/index.html` directly in any modern web browser.
3. **Using a Local Server (Recommended)**: For the best experience (especially with dynamic JS data and RTL toggling), use a local development server.
    - If using **VS Code**, we recommend the **Live Server** extension.
    - Alternatively, use Python: `python -m http.server 8000`.

## 🌐 Production Deployment

1. **Upload Assets**: Upload the entire root directory to your web server via FTP or using your hosting provider's file manager.
2. **Direct Entry**: Ensure your server is configured to point to `index.html` at the root. This file provides the initial cinematic loader and directs traffic into the `pages/` directory.
3. **SSL Certificate**: While not strictly required for a static template, an SSL certificate (HTTPS) is highly recommended for security and SEO.

## ⚙️ Dependencies

VaultEscape is 100% self-contained. All scripts and styles are located in the `assets/` folder. No internet connection is required for the template to function.

- **JS Libraries**: Lucide Icons, ScrollReveal (bundled in `assets/js/plugins/`).
- **CSS**: Custom vanilla CSS (no frameworks).
- **Fonts**: Inter and Playfair Display (woff2 format).

---
© 2026 VaultEscape. Built for the ultimate adventure.

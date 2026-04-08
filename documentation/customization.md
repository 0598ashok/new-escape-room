# Customization Guide

This guide explains how to customize the VaultEscape template to fit your brand.

## CSS Variables
The template uses CSS custom properties (variables) for easy theming. You can find these in `assets/css/style.css`.

```css
:root {
  --clr-primary: #0A1628;  /* Deep Navy Background */
  --clr-primary-dark: #060A12;
  --clr-accent: #C9A84C;   /* Cinematic Gold */
  --clr-accent-dark: #A8842A;
  --clr-text-main: #E6EDF3;
  --clr-text-muted: rgba(230, 237, 243, 0.7);
}
```

To change the primary color to a dark crimson, for instance:
```css
:root {
  --clr-primary: #280a0a;  
  --clr-primary-dark: #120606;
  --clr-accent: #c94c4c;   
}
```

## Changing Fonts
The template uses local fonts situated in `assets/fonts/`. By default, we use Outfit for headings and Inter for body text.
1. Download your preferred font files (.woff2 recommended).
2. Place them in `assets/fonts/`.
3. Update the `@font-face` declarations in `assets/css/style.css`.
4. Update the `--font-family-body` and `--font-family-heading` CSS variables in `assets/css/style.css`.

## Changing the Logo and Favicon
1. Place your SVG logo as `logo.svg` in `assets/images/ui/`.
2. Place your favicon as `favicon.svg` in `assets/images/ui/`.
3. The template uses these files globally. If you use a `.png` or `.webp`, you must update the file extensions in all HTML files.

## Updating Images
All images are kept in `assets/images/content/`.
The escape rooms, team building, and gift card images are named according to their usage.
Update these images with your own high-quality WebP assets, ensuring consistent aspect ratios where applicable.

## Javascript Data
The escape room list and blog posts are managed in `assets/js/main.js`.
To add or remove rooms from the dashboard or blog page, edit the `SERVICES` object and `BLOG_POSTS` array located within `assets/js/main.js`.

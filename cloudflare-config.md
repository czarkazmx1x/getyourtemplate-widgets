# CloudFlare Pages Deployment Configuration

# Environment: production
# Build command: (leave empty)
# Build output directory: /
# Root directory: (leave empty)

# Environment Variables (if needed):
# NODE_ENV=production
# WIDGET_VERSION=1.0.0

# Custom Headers (in CloudFlare Pages settings):
# Access-Control-Allow-Origin: *
# Access-Control-Allow-Methods: GET, POST, OPTIONS
# Access-Control-Allow-Headers: Content-Type
# X-Content-Type-Options: nosniff
# X-Frame-Options: SAMEORIGIN
# X-XSS-Protection: 1; mode=block

# Redirects (_redirects file):
/widgets/chat.js /widgets/chat.js 200
/setup /setup.html 200
/demo /demo.html 200
/docs /README.md 200

# MIME Types (handled automatically by CloudFlare):
# .js -> application/javascript
# .css -> text/css
# .html -> text/html
# .json -> application/json
# ==========================================================================
# N. NANDITHA — PORTFOLIO (traditional HTML/CSS/JS/jQuery static site)
# Production image for Render Docker Web Service (or any Docker host).
# Serves the static files with nginx on port 10000.
# ==========================================================================

FROM nginx:alpine

# Copy the four HTML pages into the nginx web root
COPY index.html resume.html biodata.html contact.html /usr/share/nginx/html/

# Copy the shared assets (same stylesheet / script / images on every page)
COPY css/    /usr/share/nginx/html/css/
COPY js/     /usr/share/nginx/html/js/
COPY images/ /usr/share/nginx/html/images/

# Replace the default server config with our port-10000 configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Render expects the container to listen on port 10000
EXPOSE 10000

# Run nginx in the foreground (required for Docker containers)
CMD ["nginx", "-g", "daemon off;"]

# Archived marketplace backend

The React app in the parent directory runs independently. This directory preserves the earlier Node.js marketplace, including submissions, private image storage, and curator tools.

If you need to run it, install its dependencies from this directory and run `npm start`. Set `ADMIN_PASSWORD` in the shell before startup to enable curator access as user `curator`. Optional settings are `SITE_URL`, `HOST`, `PORT`, `DB_PATH`, `RATE_LIMIT_SECRET`, and `TRUST_CLIENT_IP_HEADER`. Use a different port when running alongside the React development server. Existing data from the original app stays in the parent directory's `.runtime/` folder.

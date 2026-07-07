# Deployment Checklist

## Environment Checks
- [ ] `MONGO_URI` is securely added to the Backend production environment.
- [ ] `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET` are securely set.
- [ ] `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` are configured.
- [ ] `SMTP_USER` and `SMTP_PASS` are configured for email notifications.
- [ ] `CLIENT_URL` correctly matches the production Vercel frontend URL.
- [ ] `NEXT_PUBLIC_API_URL` correctly matches the Render backend URL.

## Configuration & Network
- [ ] Strict CORS policy enabled and verified on Render.
- [ ] Vercel routing paths correctly match App Router semantics.
- [ ] Render instance possesses a basic health check ping configuration to `/api/v1/health`.
- [ ] MongoDB Atlas allows network requests from the Render instance's IP addresses (or `0.0.0.0/0` if secure).

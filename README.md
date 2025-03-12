# SpreadIt

## Running

1. Main setup:
   ```bash
   # Clone project
   git clone git@github.com:CSC307Winter2025/SpreadIt.git
   cd SpreadIt

   # Install packages
   npm install

   # Run database in Docker
   docker compose up -d

   # Generate Prisma client and seed the database
   npx prisma migrate reset

   # Configure .env file
   cp .env.example .env
   open .env # macOS only
   ```
7. Get [uploadthing](https://uploadthing.com/dashboard) token (or we can email it) and set `UPLOADTHING_TOKEN` in `.env`
8. Run the app: `npm run dev`
9. Open [http://localhost:3000](http://localhost:3000)
10. Register for an account (or use the default username and password: `grilled_cheese_123`)

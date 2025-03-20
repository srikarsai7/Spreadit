# SpreadIt

## Running

> [!NOTE]
> Prior to running, ensure:
> - Port `5532` is free for the Postgres Docker image
> - Port `3000` is free for the NextJS application
> - You have Node.js installed (v23.6.1 is known to work)
> - You have Docker installed and running
> - You have a Git SSH key set up with access to the CSC307Winter2025 GitHub org

```bash
# 1. Clone project
git clone git@github.com:CSC307Winter2025/SpreadIt.git
cd SpreadIt

# 2. Install packages
npm i

# 3. Run database in Docker
docker compose up -d

# 4. Copy/configure .env file (no configuration needed currently)
cp .env.example .env

# 5. Generate Prisma client and seed the database
npx prisma migrate reset

# 6. Run the app (should give you the URL to open as well)
npm run dev

# 7. Use the default username and password: "grilled_cheese_123" (or register for an account)
```

# SpreadIt

## Running

> [!NOTE]  
> Docker will run the DB on port `5532`, so please make sure that port is free.

```bash
# 1. Clone project
git clone git@github.com:CSC307Winter2025/SpreadIt.git
cd SpreadIt

# 2. Install packages
npm i

# 3. Run database in Docker
docker compose up -d

# 4. Generate Prisma client and seed the database
npx prisma migrate reset

# 5. Copy/configure .env file (no configuration needed currently)
cp .env.example .env

# 6. Run the app (should give you the URL to open as well)
npm run dev

# 7. Use the default username and password: "grilled_cheese_123" (or register for an account)
```

# SpreadIt

## Running

1. Main setup:
   ```bash
   git clone https://github.com/CSC307Winter2025/SpreadIt
   cd SpreadIt
   npm install
   docker up compose -d
   cp .env.example .env
   ```
7. Get [uploadthing](https://uploadthing.com/dashboard) token (or we can email it) and set `UPLOADTHING_TOKEN` in `.env`
8. Run the app: `npm run dev`
9. Open [http://localhost:3000](http://localhost:3000)


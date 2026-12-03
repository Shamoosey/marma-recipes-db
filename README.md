## Recipe Tracker Db Application

### Author: Shamus Osler

### Steps to Run Recipe Tracker DB

Follow the steps outlined in the [recipe-tracker](https://github.com/sosler-rrc/recipe-tracker) github

Download Dependencies

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (runs the API, Postgres and ngrok)
- [PGAdmin](https://www.pgadmin.org/download/) (Optional - PGAdmin allows you to interact directly with the database, on port 5434)

Create an .env file at the base of the repo and add the following configuration items
Example

```sh
   DATABASE_URL="postgresql://postgres:postgres@localhost:5434/postgres?schema=recipe-tracker"
   FRONTEND_URL=http://localhost:5173
   NODE_ENV=development
   PORT=3000
   CLERK_PUBLISHABLE_KEY=<clerk_public_key>
   CLERK_SECRET_KEY=<clerk_secret_key>
   CLERK_WEBHOOK_SECRET=<clerk_webhook_key>
   SPACES_KEY=<digital_ocean_spaces_key>
   SPACES_SECRET=<digital_ocean_spaces_secret_key>
   SPACES_BUCKET=<digital_ocean_spaces_bucket>
   SPACES_REGION=<digital_ocean_spaces_region>
   NGROK_AUTHTOKEN=<ngrok_auth_token>
   NGROK_DOMAIN=<ngrok_domain_without_https>
```

1. Install dependencies
   `npm i`

2. Generate the Prisma client
   `npx prisma generate`

3. Run the application (API, Postgres and ngrok)
   `docker compose up --build -d`

4. Migrate Database
   `npm run prisma:migrate`

5. Seed the database
   `npm run prisma:seed`

View logs with `docker compose logs -f api` and stop with `docker compose down`.

### Development Notes

- Source code changes restart the API automatically
- After schema changes, run `npm run prisma:migrate`, `npx prisma generate`, then `docker compose restart api`
- After dependency changes, run `npm i`, then `docker compose up --build -d -V`

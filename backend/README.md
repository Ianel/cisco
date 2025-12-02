# CISCO Backend

## Setup

- Clone the repository: `git clone https://github.com/Ianel/cisco.git`
- Go to `backend/`
- Install dependencies: `npm install`
- Generate `JWT_SECRET_KEY` with: `npm run jwt:generate`
- Copy the generated key to `.env`
- Copy `.env-example` to `.env`:

```js
# Server port
PORT=4000

# Database config
DATABASE_HOST="localhost"
DATABASE_USER="root"
DATABASE_PASSWORD="your-password"
DATABASE_PORT=3306
DATABASE_NAME="cisco"

# JWT token
JWT_SECRET_KEY="your-super-secret-key"

```

- Create database and tables by copying `src/db.sql` content to your MySQL RDBMS
- Create this folder: `src/uploads/`
- Run the app: `npm run dev`

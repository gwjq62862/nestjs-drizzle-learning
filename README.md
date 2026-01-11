# NestJS with Drizzle ORM Project

This is a backend application built with **NestJS** and **Drizzle ORM**, using **PostgreSQL** as the database. It demonstrates a modern backend architecture with type-safe database interactions, migrations, and relationship management.

## 🚀 Tech Stack

-   **Framework:** [NestJS](https://nestjs.com/)
-   **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
-   **Database:** PostgreSQL
-   **Migration Tool:** Drizzle Kit
-   **Language:** TypeScript

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

-   [Node.js](https://nodejs.org/) (v18 or later recommended)
-   [PostgreSQL](https://www.postgresql.org/) database instance

## 🛠️ Installation

1.  **Clone the repository** (if applicable) or navigate to the project directory.

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Environment Configuration:**

    Create a `.env` file in the root directory (if it doesn't exist) and add your database connection string:

    ```env
    DATABASE_URL="postgresql://user:password@localhost:5432/db_name"
    ```

    *Replace `user`, `password`, `localhost`, `5432`, and `db_name` with your actual PostgreSQL credentials.*

## 🗄️ Database Schema

The project includes the following entities and relationships:

### Entities

1.  **User** (`user`)
    -   Basic user information (name, email, password).
    -   **Relationships:**
        -   Has one **ProfileInfo**.
        -   Has many **Posts**.
        -   Has many **Comments**.
        -   Belongs to many **Groups** (via `group_to_user`).

2.  **ProfileInfo** (`profile_info`)
    -   Additional user details stored as JSONB metadata.
    -   **Relationships:** Belongs to one **User**.

3.  **Post** (`posts`)
    -   Blog posts or content entries.
    -   **Relationships:**
        -   Belongs to one **User** (Author).
        -   Has many **Comments**.

4.  **Comment** (`comments`)
    -   Comments on posts.
    -   **Relationships:**
        -   Belongs to one **User** (Author).
        -   Belongs to one **Post**.

5.  **Group** (`groups`)
    -   User groups or communities.
    -   **Relationships:** Belongs to many **Users** (via `group_to_user`).

6.  **GroupToUser** (`group_to_user`)
    -   Junction table for the Many-to-Many relationship between **Users** and **Groups**.

## ⚙️ Running the Application

### Development Mode

To start the NestJS development server:

```bash
npm run start:dev
```

The server will typically start on `http://localhost:3000` (check `main.ts` for port configuration).

### Production Mode

```bash
npm run build
npm run start:prod
```

## 📦 Database Migrations

This project uses **Drizzle Kit** to manage database schema changes.

-   **Generate Migrations:**
    Creates a new SQL migration file based on your schema changes in `src/drizzle/schema/`.

    ```bash
    npm run generate
    ```

-   **Run Migrations:**
    Applies the generated migrations to your connected database.

    ```bash
    npm run migrate
    ```

-   **Drizzle Studio:**
    Opens a GUI to inspect and manage your database data.

    ```bash
    npm run studio
    ```

## 🌱 Database Seeding

A seed script is available to populate the database with initial dummy data.

**To run the seed script:**

You may need to run this directly using `ts-node` or add a script to `package.json`. Based on the file location `src/drizzle/seeding/seed.ts`:

```bash
npx ts-node src/drizzle/seeding/seed.ts
```

*Note: Ensure your `.env` file is correctly set up before seeding.*

## 🧪 Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# test coverage
npm run test:cov
```

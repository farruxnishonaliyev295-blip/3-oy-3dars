CREATE DATABASE youtube;
\c youtube;

CREATE Table "users"(
    "id"  SERIAL PRIMARY KEY,
    "username" VARCHAR(32) NOT NULL,
    "password" VARCHAR(12) NOT NULL,
    "avatar" TEXT NOT NULL
);

CREATE TABLE "files"(
    "id" SERIAL PRIMARY KEY,
    "title" VARCHAR(233) NOT NULL,
    "file_name" VARCHAR(233) NOT NULL,
    "size" INTEGER NOT NULL,
    "user_id" INT REFERENCES "users"(id) ON DELETE CASCADE,
    "created_at" TIMESTAMP DEFAULT (CURRENT_TIMESTAMP)
);
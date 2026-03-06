CREATE EXTENSION IF NOT EXISTS "pgcrypto";

ALTER TABLE "Student"
ADD COLUMN "id_uuid" UUID;

UPDATE "Student"
SET "id_uuid" = gen_random_uuid()
WHERE "id_uuid" IS NULL;

ALTER TABLE "Student"
ALTER COLUMN "id_uuid" SET NOT NULL,
ALTER COLUMN "id_uuid" SET DEFAULT gen_random_uuid();

ALTER TABLE "Student"
DROP CONSTRAINT "Student_pkey";

ALTER TABLE "Student"
DROP COLUMN "id";

ALTER TABLE "Student"
RENAME COLUMN "id_uuid" TO "id";

ALTER TABLE "Student"
ADD CONSTRAINT "Student_pkey" PRIMARY KEY ("id");

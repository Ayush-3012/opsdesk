-- CreateEnum
CREATE TYPE "PlatformRole" AS ENUM ('SuperAdmin', 'User');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "platformRole" "PlatformRole" NOT NULL DEFAULT 'User';

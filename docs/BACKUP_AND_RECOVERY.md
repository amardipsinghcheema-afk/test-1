# Ranja Dairy Farmer — Backup, Disaster Recovery & Rollback Guide

## 1. PostgreSQL Automated Backups
- **Daily Logical Snapshot (`pg_dump`):**
  ```bash
  pg_dump --format=custom --no-owner --no-acl "$DATABASE_URL" \
    --file="ranja-dairy-backup-$(date -u +%Y%m%dT%H%M%SZ).dump"
  ```
- **Recommended Retention:** 14 daily encrypted snapshots + 4 weekly snapshots + Point-in-Time Recovery (PITR) WAL archiving on managed PostgreSQL (e.g., Supabase, Neon, RDS, or Railway Postgres).
- **Encryption:** Encrypt all backup archives at rest (AES-256 / KMS) and restrict access strictly to infrastructure administrators.

## 2. Database Restoration Verification (Non-Production Drill)
1. Provision a clean staging database (`STAGING_DATABASE_URL`).
2. Restore the latest archive:
   ```bash
   pg_restore --clean --if-exists --no-owner --dbname="$STAGING_DATABASE_URL" ranja-dairy-backup.dump
   ```
3. Verify schema & counts:
   ```bash
   DATABASE_URL="$STAGING_DATABASE_URL" pnpm db:validate
   ```
4. Verify `/api/health` reports `"database": { "status": "connected" }`.

## 3. Prisma Migration Rollback Procedure
- Always create a pre-migration `pg_dump` snapshot prior to running `prisma migrate deploy`.
- If a schema change must be rolled back:
  1. Pause write traffic or switch to maintenance mode.
  2. Restore the pre-migration snapshot OR apply a forward compensating SQL migration via `prisma migrate resolve`.
  3. Re-deploy the previous immutable Git release tag.

## 4. Media Storage & Brand Asset Backups
- Static brand assets (`/public/brand/logo-placeholder.svg`) and source code are version-controlled in Git.
- Uploaded customer-facing farm photography, videos, 360° panoramas, and GLB 3D assets stored in S3/R2 buckets must enable bucket versioning and cross-region lifecycle replication.

## 5. Administrator Account Recovery
- **Self-Service Token Recovery:** Initiated via `/admin/login` → **Password Recovery** (`POST /api/admin/auth/password-reset`). Tokens are SHA-256 hashed, single-use, expire in 30 minutes, and automatically revoke all prior `AdminSessionRecord` entries on reset.
- **Emergency Super Administrator Recovery:** If locked out of all Super Administrator accounts, an infrastructure operator with direct database access can execute a one-time recovery script using `hashPassword()` from `src/lib/auth/password.ts` (never storing plaintext credentials) and immediately rotate `AUTH_SESSION_SECRET`.

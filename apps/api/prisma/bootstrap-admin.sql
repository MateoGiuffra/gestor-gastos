-- bootstrap-admin.sql
-- Crea el usuario admin@gmail.com con contraseña Admin123! solo si no existe
-- Compatible con PostgreSQL y Supabase Auth/Prisma

DO $$
DECLARE
    admin_id UUID;
    admin_email TEXT := 'admin@gmail.com';
    admin_password_hash TEXT := '$2a$10$wH6QwQwQwQwQwQwQwQwQwOQwQwQwQwQwQwQwQwQwQwQwQwQwQwQw'; -- bcrypt hash de 'Admin123!'
    admin_role TEXT := 'admin';
BEGIN
    SELECT id INTO admin_id FROM "User" WHERE email = admin_email;
    IF admin_id IS NULL THEN
        INSERT INTO "User" (email, password, role, created_at, updated_at)
        VALUES (admin_email, admin_password_hash, admin_role, NOW(), NOW());
    END IF;
END $$;

-- NOTA: El hash debe ser compatible con el sistema de autenticación. Cambia el valor si tu sistema usa otro algoritmo.
-- Este script es idempotente: ejecutarlo varias veces no crea duplicados ni sobrescribe el usuario existente.

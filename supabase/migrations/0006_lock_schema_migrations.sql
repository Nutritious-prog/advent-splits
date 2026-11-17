-- schema_migrations is created by the migration runner, outside the numbered files,
-- so it kept Supabase's default grants for the public API roles. RLS already blocks
-- access; revoking the grants makes that explicit (checked by scripts/verify-db.ts).
do $$
begin
  if exists (select 1 from pg_roles where rolname = 'anon') then
    revoke all on schema_migrations from anon;
  end if;
  if exists (select 1 from pg_roles where rolname = 'authenticated') then
    revoke all on schema_migrations from authenticated;
  end if;
end $$;

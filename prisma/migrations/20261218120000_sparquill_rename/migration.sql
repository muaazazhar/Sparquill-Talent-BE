-- NovaHire is now Sparquill Talent. Only seeded demo logins and seeded copy change; "is_demo" stays as it is.
UPDATE "users" SET "email" = replace(lower("email"), '@novahire.app', '@talent.sparquill.com')
WHERE "is_demo" AND lower("email") LIKE '%@novahire.app';
UPDATE "users" SET "first_name" = 'Talent'
WHERE "email" = 'admin@talent.sparquill.com' AND "first_name" = 'Nova';

UPDATE "system_settings" SET "value" = '"Sparquill Talent"'::jsonb WHERE "key" = 'platform.name' AND "value" = '"NovaHire"'::jsonb;
UPDATE "system_settings" SET "value" = '"admin@sparquill.com"'::jsonb WHERE "key" = 'platform.support_email' AND "value" = '"support@novahire.app"'::jsonb;

UPDATE "email_templates" SET
  "subject" = replace("subject", 'NovaHire', 'Sparquill Talent'),
  "body_html" = replace("body_html", 'NovaHire', 'Sparquill Talent'),
  "body_text" = replace("body_text", 'NovaHire', 'Sparquill Talent')
WHERE concat("subject", "body_html", "body_text") LIKE '%NovaHire%';
UPDATE "notifications" SET "body" = replace("body", 'NovaHire', 'Sparquill Talent') WHERE "body" LIKE '%NovaHire%';
UPDATE "interviews" SET "meeting_url" = replace("meeting_url", 'https://meet.novahire.app/', 'https://meet.sparquill.com/')
WHERE "meeting_url" LIKE 'https://meet.novahire.app/%';

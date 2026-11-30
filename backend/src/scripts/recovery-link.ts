// Development helper: prints a password reset link without sending any email.
// Usage: npx tsx src/scripts/recovery-link.ts someone@example.com
import { supabaseAdmin } from '../config/supabase';
import { env } from '../config/env';

async function main() {
  const email = process.argv[2];
  if (!email) {
    console.error('Usage: npx tsx src/scripts/recovery-link.ts someone@example.com');
    process.exit(1);
  }

  const { data, error } = await supabaseAdmin.auth.admin.generateLink({
    type: 'recovery',
    email,
    options: { redirectTo: `${env.corsOrigin}/reset-password` },
  });

  if (error) {
    console.error('Could not create the link:', error.message);
    process.exit(1);
  }

  console.log(data.properties.action_link);
}

main();

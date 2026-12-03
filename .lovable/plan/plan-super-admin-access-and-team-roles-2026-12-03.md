# Plan — Super Admin access and team roles

## What will change
- Promote `timothy.ogundele@cdkindustries.com` to Super Admin for existing accounts and future sign-ups; the password stays private and is entered only on the sign-in/setup screen.
- Add a team-access area to the project editor so Super Admins can invite users or update existing users as Admins or Super Admins.
- Keep project editing available to both roles; restrict user and role management to Super Admins.

## Technical details
- Add the Super Admin role and database-enforced checks. Preserve the designated account, prevent self-demotion and prevent removing the last Super Admin.
- Protect role reads/writes with row-level security and authenticated server functions; attach the signed-in token to those function calls.
- Add tests for the designated account and the allowed role values, then verify the sign-in, invitation, and role-management screens.
# Architecture decisions

- Project portfolio content is stored in Lovable Cloud and exposed publicly only when published; admin mutations require an authenticated database role and row-level security because frontend route checks alone are not authorization.
- Project photos use a private Lovable Cloud Storage bucket; only published projects receive time-limited visitor links signed inside the server function, while uploads and management require the authenticated CDK admin role.
- Team access uses authenticated server functions and database-enforced Super Admin policies; only Super Admins can invite or change project-user roles so browser controls never grant authority alone.
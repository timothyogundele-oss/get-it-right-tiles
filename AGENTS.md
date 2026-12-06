# Architecture decisions

- Project portfolio content is stored in Lovable Cloud and exposed publicly only when published; admin mutations require an authenticated database role and row-level security because frontend route checks alone are not authorization.
- Project photos use a private Lovable Cloud Storage bucket; only published projects receive time-limited visitor links signed inside the server function, while uploads and management require the authenticated CDK admin role.
- Super Admin team management uses protected server functions behind project-level bearer-token middleware and guarded role RPCs; this repo lacks the generated auth attacher, and RLS prevents browser-side privilege changes.
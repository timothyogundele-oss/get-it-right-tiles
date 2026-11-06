# Architecture decisions

- Project portfolio content is stored in Lovable Cloud and exposed publicly only when published; admin mutations require an authenticated database role and row-level security because frontend route checks alone are not authorization.
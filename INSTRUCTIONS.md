# Campus Chaos Coordinator

## Setup
The project is initialized in the root directory.

### Prerequisites
- Node.js (already installed)
- Supabase Project (already connected)

### Running the Application
1. Install dependencies (if not already):
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Backend Status
- Tables created: `users`, `attendance`, `timetable`, `notes`, `classrooms`, `classroom_bookings`, `complaints`, `audit_log`.
- Storage Buckets: `notes`, `complaints`, `avatars`.
- Realtime enabled for critical tables.
- RLS enabled (basic/permissive policies where applicable).

## Next Steps
- Implement Staff and Admin dashboards in `src/app/staff/dashboard` and `src/app/admin/dashboard`.
- Connect the frontend components to the Supabase tables using `supabaseClient`.
- Add authentication logic to link `auth.users` with `public.users`.

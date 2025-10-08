# Database Setup Guide

This guide explains how to set up the database for the FitPro fitness platform.

## Database Schema

The platform uses a PostgreSQL database with the following main tables:

- **users**: User accounts and subscription information
- **classes**: Fitness class definitions
- **class_sessions**: Scheduled instances of classes
- **bookings**: User class reservations
- **waitlist**: Waitlist for full classes
- **forum_posts**: Community forum posts
- **forum_replies**: Replies to forum posts
- **chat_messages**: Real-time chat messages
- **news**: News and announcements
- **blog_posts**: SEO-optimized blog articles
- **premium_content**: Gated premium content
- **consultations**: Nutrition consultation bookings
- **user_goals**: User fitness goals and tracking
- **activity_log**: User activity history

## Setup Instructions

### Option 1: Using Supabase (Recommended)

1. Create a Supabase project at https://supabase.com
2. Go to the SQL Editor in your Supabase dashboard
3. Run the scripts in order:
   - `scripts/01-create-tables.sql`
   - `scripts/02-seed-data.sql`
4. Add your Supabase credentials to environment variables:
   \`\`\`
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   \`\`\`

### Option 2: Using Neon

1. Create a Neon project at https://neon.tech
2. Connect to your database using the provided connection string
3. Run the SQL scripts using the Neon SQL Editor or psql
4. Add your connection string to environment variables:
   \`\`\`
   DATABASE_URL=your_neon_connection_string
   \`\`\`

### Option 3: Local PostgreSQL

1. Install PostgreSQL locally
2. Create a new database: `createdb fitpro`
3. Run the SQL scripts:
   \`\`\`bash
   psql fitpro < scripts/01-create-tables.sql
   psql fitpro < scripts/02-seed-data.sql
   \`\`\`
4. Add your connection string to environment variables:
   \`\`\`
   DATABASE_URL=postgresql://user:password@localhost:5432/fitpro
   \`\`\`

## API Routes

The following API routes are available:

- `GET /api/classes` - List all classes
- `POST /api/classes` - Create a new class (admin only)
- `GET /api/bookings` - Get user's bookings
- `POST /api/bookings` - Create a new booking
- `DELETE /api/bookings?id=xxx` - Cancel a booking
- `GET /api/forum/posts` - List forum posts
- `POST /api/forum/posts` - Create a new forum post

## Security Considerations

1. **Authentication**: Implement NextAuth.js or similar for user authentication
2. **Authorization**: Check user roles before allowing admin operations
3. **Rate Limiting**: Implement rate limiting on API routes
4. **Input Validation**: Validate all user inputs before database operations
5. **SQL Injection**: Use parameterized queries to prevent SQL injection
6. **CORS**: Configure CORS headers appropriately for your domain

## Next Steps

1. Choose your database provider (Supabase, Neon, or local PostgreSQL)
2. Run the setup scripts
3. Update `lib/db.ts` with your database connection code
4. Implement authentication in API routes
5. Test the API endpoints
6. Deploy to production

For more information, see the technical specification document.

// Database connection utility
// This file provides a reusable database connection

// For PostgreSQL with node-postgres
// import { Pool } from 'pg'
//
// export const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
// })

// For Supabase
// import { createClient } from '@supabase/supabase-js'
//
// export const supabase = createClient(
//   process.env.NEXT_PUBLIC_SUPABASE_URL!,
//   process.env.SUPABASE_SERVICE_ROLE_KEY!
// )

// For Neon
// import { neon } from '@neondatabase/serverless'
//
// export const sql = neon(process.env.DATABASE_URL!)

// Example query helper
export async function query(text: string, params?: any[]) {
  // TODO: Implement based on your database choice
  console.log("[v0] Database query:", text, params)
  throw new Error("Database not configured. Please set up your database connection.")
}

// Example transaction helper
export async function transaction(callback: (client: any) => Promise<void>) {
  // TODO: Implement based on your database choice
  console.log("[v0] Database transaction")
  throw new Error("Database not configured. Please set up your database connection.")
}

// Fail fast with a clear message instead of an opaque Supabase error.
const required = (value: string | undefined): string => {
  if (!value) throw new Error("Missing environment configuration")
  return value
}

// NEXT_PUBLIC_* values must be referenced statically so Next can inline them.
export const supabaseUrl = () => required(process.env.NEXT_PUBLIC_SUPABASE_URL)
export const supabaseAnonKey = () =>
  required(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)

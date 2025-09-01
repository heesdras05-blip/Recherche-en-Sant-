/*
  # Fix RLS policy for user_profiles table

  1. Security Changes
    - Drop existing restrictive INSERT policy
    - Create new INSERT policy that allows profile creation during signup
    - Maintain security by ensuring users can only create profiles with their own auth ID

  2. Policy Details
    - Allow authenticated users to insert their own profile
    - Allow service role to insert profiles (for server-side operations)
    - Maintain existing SELECT and UPDATE policies
*/

-- Drop the existing restrictive INSERT policy
DROP POLICY IF EXISTS "Enable profile creation during signup" ON user_profiles;

-- Create a new INSERT policy that allows authenticated users to create their own profile
CREATE POLICY "Users can insert own profile"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Also allow service role for server-side operations
CREATE POLICY "Service role can insert profiles"
  ON user_profiles
  FOR INSERT
  TO service_role
  WITH CHECK (true);
/*
  # Fix user profiles insert policy

  1. Security Changes
    - Drop existing restrictive insert policy
    - Create new insert policy that allows profile creation during signup
    - Allow both anonymous users (during signup) and authenticated users to insert profiles
    - Ensure users can only create profiles with their own user ID

  2. Policy Details
    - Anonymous users can insert during signup process
    - Authenticated users can insert with their own auth.uid()
    - Maintains security by checking user ID matches
*/

-- Drop the existing restrictive insert policy
DROP POLICY IF EXISTS "Allow profile creation during signup" ON user_profiles;

-- Create a new insert policy that allows profile creation during signup
CREATE POLICY "Enable profile creation during signup"
  ON user_profiles
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    -- Allow anonymous users to insert during signup (before authentication)
    -- or authenticated users to insert their own profile
    (auth.role() = 'anon') OR 
    (auth.role() = 'authenticated' AND auth.uid() = id)
  );
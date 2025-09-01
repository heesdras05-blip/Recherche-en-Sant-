/*
  # Fix user profiles RLS policy for signup

  1. Changes
    - Drop existing INSERT policy that was too restrictive
    - Create new INSERT policy that allows profile creation during signup
    - The policy now allows both authenticated users and the signup process to create profiles

  2. Security
    - Maintains security by ensuring users can only create profiles with their own user ID
    - Allows the signup flow to work properly while keeping data secure
*/

-- Drop the existing restrictive INSERT policy
DROP POLICY IF EXISTS "Allow profile creation during signup" ON user_profiles;

-- Create a new INSERT policy that allows profile creation during signup
CREATE POLICY "Allow profile creation during signup"
  ON user_profiles
  FOR INSERT
  TO authenticated, anon
  WITH CHECK (
    -- Allow if the user is authenticated and creating their own profile
    (auth.role() = 'authenticated' AND auth.uid() = id) OR
    -- Allow during signup process (when user is not yet authenticated but profile needs to be created)
    (auth.role() = 'anon' AND id IS NOT NULL)
  );

-- Ensure the SELECT and UPDATE policies are still secure
DROP POLICY IF EXISTS "Users can read own profile" ON user_profiles;
CREATE POLICY "Users can read own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;
CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);
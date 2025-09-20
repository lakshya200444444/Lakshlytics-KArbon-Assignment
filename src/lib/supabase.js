import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ckakkofkahgjixtnexmp.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNrYWtrb2ZrYWhnaml4dG5leG1wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzMzA4NTUsImV4cCI6MjA3MzkwNjg1NX0.yRmko3H8j0LqPZYdAgUfEtiqOXen6zrv1E4GTpm3P2w";

export const supabase = createClient(supabaseUrl, supabaseKey);

export const signUp = async (email, password) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  return { data, error };
};

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
};

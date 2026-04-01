import { supabase } from "./supabaseClient";

export const signUp = async (email, password, username) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        username,
        avatar_url: `https://ui-avatars.com/api/?name=${username}&background=10B981&color=fff`,
      },
    },
  });

  if (error) throw error;

  // After successful signup, insert into profiles table
  // This satisfies foreign key constraints for tables like watched_movies
  if (data.user) {
    const { error: profileError } = await supabase
      .from('profiles')
      .insert({
        id: data.user.id,
        username,
        avatar_url: `https://ui-avatars.com/api/?name=${username}&background=10B981&color=fff`,
      });

    if (profileError) {
      console.error("Error creating profile:", profileError.message);
      // Even if profile creation fails, the user is signed up in Supabase Auth.
      // However, typical app logic would want to handle this or retry.
    }
  }

  return data;
};

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getSession = async () => {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) throw error;
  return session;
};

export const onAuthStateChange = (callback) => {
  return supabase.auth.onAuthStateChange(callback);
};

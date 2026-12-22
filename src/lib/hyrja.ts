import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";

export type Perdoruesi = { id: string; email: string };

function ngaSesioni(sesioni: Session | null): Perdoruesi | null {
  return sesioni ? { id: sesioni.user.id, email: sesioni.user.email ?? "" } : null;
}

function klienti() {
  if (!supabase) {
    throw new Error("Lidhja me Supabase nuk është konfiguruar. Kontrollo .env.");
  }
  return supabase;
}

export async function hyr(email: string, fjalekalimi: string): Promise<void> {
  const { error } = await klienti().auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password: fjalekalimi,
  });
  if (error) throw new Error(error.message);
}

export async function krijoLlogari(email: string, fjalekalimi: string): Promise<"hyri" | "konfirmo"> {
  const { data, error } = await klienti().auth.signUp({
    email: email.trim().toLowerCase(),
    password: fjalekalimi,
  });
  if (error) throw new Error(error.message);
  return data.session ? "hyri" : "konfirmo";
}

export async function dergoRikthimFjalekalimi(email: string, redirectTo: string): Promise<void> {
  const { error } = await klienti().auth.resetPasswordForEmail(email.trim().toLowerCase(), { redirectTo });
  if (error) throw new Error(error.message);
}

export async function shkembyeKodRikthimi(code: string): Promise<void> {
  const { error } = await klienti().auth.exchangeCodeForSession(code);
  if (error) throw new Error(error.message);
}

export async function ndryshoFjalekalimin(fjalekalimi: string): Promise<void> {
  const { error } = await klienti().auth.updateUser({ password: fjalekalimi });
  if (error) throw new Error(error.message);
}

export async function dil(): Promise<void> {
  const { error } = await klienti().auth.signOut();
  if (error) throw new Error(error.message);
}

export function degjoSesionin(ndryshoi: (p: Perdoruesi | null) => void): () => void {
  const client = supabase;
  if (!client) {
    ndryshoi(null);
    return () => {};
  }

  const { data: { subscription } } = client.auth.onAuthStateChange((_ngjarja, sesioni) => {
    ndryshoi(ngaSesioni(sesioni));
  });

  return () => subscription.unsubscribe();
}

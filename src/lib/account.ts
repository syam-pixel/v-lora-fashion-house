import { useSyncExternalStore } from "react";

import { supabase } from "@/integrations/supabase/client";

export type AccountUser = { id: string; email: string };
export type Account = { ready: boolean; user: AccountUser | null };
export type IdentityEvent = "SIGNED_IN" | "SIGNED_OUT" | "USER_UPDATED";

const SERVER: Account = { ready: false, user: null };
let state: Account = SERVER;
let started = false;
const listeners = new Set<() => void>();
const identityListeners = new Set<(event: IdentityEvent) => void>();

// Read once, before the Supabase client tidies the address bar: email links land with
// their result (and any error) in the URL.
const landing =
  typeof window === "undefined"
    ? new URLSearchParams()
    : new URLSearchParams(`${window.location.hash.slice(1)}&${window.location.search.slice(1)}`);
let landingType: string | null = landing.get("type");

/** True when the visitor arrived from an email link that had expired or was already used. */
export function landedWithLinkError(): boolean {
  return landing.has("error_description") || landing.has("error_code");
}

/** "signup" or "recovery" the first time it is asked after arriving from an email link. */
export function takeLandingType(): string | null {
  const type = landingType;
  landingType = null;
  return type;
}

// The app's only auth subscriber: pages read the session through useAccount().
function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  supabase.auth.onAuthStateChange((event, session) => {
    const next: AccountUser | null = session?.user
      ? { id: session.user.id, email: session.user.email ?? "" }
      : null;
    const sameUser = state.user?.id === next?.id;
    if (!state.ready || !sameUser || state.user?.email !== next?.email) {
      state = { ready: true, user: next };
      listeners.forEach((l) => l());
    }
    // SIGNED_IN also fires when a tab regains focus; only a change of person counts.
    if (event === "SIGNED_OUT" || event === "USER_UPDATED" || (event === "SIGNED_IN" && !sameUser)) {
      identityListeners.forEach((l) => l(event));
    }
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  start();
  return () => {
    listeners.delete(listener);
  };
}

export function useAccount(): Account {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => SERVER,
  );
}

export function onIdentityChange(listener: (event: IdentityEvent) => void) {
  identityListeners.add(listener);
  start();
  return () => {
    identityListeners.delete(listener);
  };
}

/** For modules outside React that follow who is signed in (the wishlist does). */
export function getAccount(): Account {
  return state;
}

export function watchAccount(listener: () => void) {
  return subscribe(listener);
}

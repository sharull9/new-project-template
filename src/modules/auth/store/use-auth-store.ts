"use client";

import type { AuthUser } from "@/modules/auth/api/sign-in/type";
import { create } from "zustand";
import { persist } from "zustand/middleware";

// Dummy user for demonstration; replace with your real user data/source if needed.
const DEMO_USER: AuthUser = {
  id: "1",
  name: "Demo User",
  email: "demo@example.com",
  roles: ["admin"],
  permissions: ["core:read", "core:write"],
};

type AuthStatus = "anonymous" | "authenticated";

type AuthState = {
  status: AuthStatus;
  userId?: string;
  token?: string;
  signIn: (identifier: string, password: string) => AuthUser;
  signOut: () => void;
  hydrateFromToken: () => AuthUser | undefined;
};

function toAuthUser(userId: string): AuthUser {
  // In a real app, fetch user by id from your API or data store.
  if (userId === DEMO_USER.id) {
    return DEMO_USER;
  }
  throw new Error("User not found.");
}

function createMockToken(userId: string) {
  return `mock-token-${userId}`;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      status: "anonymous",
      signIn: (identifier, password) => {
        // Demo logic: any identifier/password is valid for the demo user
        if (
          identifier.trim().toLowerCase() !== DEMO_USER.email.toLowerCase() ||
          password !== "password"
        ) {
          throw new Error("Invalid credentials.");
        }

        set({
          status: "authenticated",
          userId: DEMO_USER.id,
          token: createMockToken(DEMO_USER.id),
        });
        return DEMO_USER;
      },
      signOut: () => {
        set({ status: "anonymous", userId: undefined, token: undefined });
      },
      hydrateFromToken: () => {
        const { status, userId } = get();
        return status === "authenticated" && userId
          ? toAuthUser(userId)
          : undefined;
      },
    }),
    {
      name: "infoware-auth-mock",
    }
  )
);

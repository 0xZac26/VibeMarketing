import { prisma } from "@/lib/db/client";
import { User } from "@prisma/client";

// Re-export the Prisma User type for consumers of this module
export type { User };

/**
 * Gets an existing user by their anonymous session ID, or creates a new one
 * if no user exists for that session yet.
 *
 * This supports anonymous usage: each visitor gets a stable identity tied to
 * their session cookie without requiring sign-up.
 */
export async function getOrCreateUser(sessionId: string): Promise<User> {
  // First, try to find an existing user for this session
  const existing = await prisma.user.findUnique({
    where: { sessionId },
  });

  if (existing) {
    return existing;
  }

  // No user found — create a fresh anonymous user record
  const created = await prisma.user.create({
    data: {
      sessionId,
    },
  });

  return created;
}

/**
 * Retrieves a user by their internal database ID.
 * Returns null if no user with the given ID exists.
 */
export async function getUserById(userId: string): Promise<User | null> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  });

  return user;
}

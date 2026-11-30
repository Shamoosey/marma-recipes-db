import { clerkClient, getAuth } from "@clerk/express";
import { NextFunction, Request, Response } from "express";

declare global {
  interface CustomJwtSessionClaims {
    publicMetadata?: {
      role?: string;
    };
  }
}

export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const { userId } = getAuth(req);

  if (!userId) {
    return res.status(401).json({ message: "Authentication required" });
  }

  const user = await clerkClient.users.getUser(userId);

  if (user.publicMetadata?.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  next();
}

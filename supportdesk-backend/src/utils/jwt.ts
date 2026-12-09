import jwt from "jsonwebtoken";
import { Role } from "@prisma/client";

export type TokenPayload = {
  userId: string;
  role: Role;
};

const secret = process.env.JWT_SECRET ?? "dev_secret";

export function signToken(payload: TokenPayload): string {
  return jwt.sign(payload, secret, { expiresIn: "8h" });
}

export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, secret) as TokenPayload;
}

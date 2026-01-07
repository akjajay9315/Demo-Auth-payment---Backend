// import dotenv from "dotenv";
// dotenv.config();

// if (!process.env.JWT_SECRET) {
//   throw new Error("JWT_SECRET is missing");
// }

// export const jwtConfig = {
//   secret: process.env.JWT_SECRET as string,
//   expiresIn: process.env.JWT_EXPIRES_IN ?? "1h",
// };

import dotenv from "dotenv";
import type { Secret } from "jsonwebtoken";

dotenv.config();

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing");
}

export const jwtConfig = {
  secret: process.env.JWT_SECRET as Secret,
  expiresIn: process.env.JWT_EXPIRES_IN ?? "1h",
} as const;

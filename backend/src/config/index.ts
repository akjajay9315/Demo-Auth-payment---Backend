// Entry point for the backend application

import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: Number(process.env.PORT),
  jwt: {
    secret: process.env.JWT_SECRET!,
    expiresIn: process.env.JWT_EXPIRES_IN!,
  },
};

export * from "./stripe.js";
export * from "./jwt.js";
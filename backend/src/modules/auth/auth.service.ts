import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { jwtConfig } from "../../config/jwt.js";
import type { Secret } from "jsonwebtoken";
import type { SignOptions } from "jsonwebtoken";

export class AuthService {
  async hash(password: string) {
    return bcrypt.hash(password, 10);
  }

  async compare(password: string, hash: string) {
    return bcrypt.compare(password, hash);
  }

  sign(payload: object): string {
    return jwt.sign(payload, jwtConfig.secret as Secret as string as string, {
      expiresIn: jwtConfig.expiresIn as string,
    } as SignOptions);
  }

  verify(token: string) {
    return jwt.verify(token, jwtConfig.secret as Secret as string);
  }
}

import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/jwt.js";

export function auth(req: any, res: any, next: any) {
  const header = req.headers.authorization;
  if (!header) return res.sendStatus(401);

  const token = header.split(" ")[1];
  req.user = jwt.verify(token, jwtConfig.secret);
  next();
}


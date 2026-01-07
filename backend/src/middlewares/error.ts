import { ZodError } from "zod";
import type { Request, Response, NextFunction } from "express";

export function errorMiddleware(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof ZodError) {
    return res.status(400).json({
      message: "Validation failed",
      errors: err.issues[0]?.message,
    });
  }

  console.error(err);

  return res.status(500).json({
    message: "Internal server error",
  });
}

// import { ZodError, ZodIssueCode } from "zod";
// import type { Request, Response, NextFunction } from "express";

// export function errorMiddleware(
//   err: unknown,
//   _req: Request,
//   res: Response,
//   _next: NextFunction
// ) {
//   if (err instanceof ZodError) {
//     const issues = err.issues;

//     // 🔴 REQUIRED FIELD ERRORS
//     const missingFields = issues
//       .filter(
//         (i) =>
//           i.code === ZodIssueCode.invalid_type &&
//           "received" in i &&
//           i.received === "undefined"
//       )
//       .map((i) => i.path[0])
//       .filter(Boolean);

//     if (
//       missingFields.includes("username") &&
//       missingFields.includes("email")
//     ) {
//       return res.status(400).json({
//         message: "username and email are required fields",
//       });
//     }

//     if (missingFields.includes("username")) {
//       return res.status(400).json({
//         message: "username is required",
//       });
//     }

//     if (missingFields.includes("email")) {
//       return res.status(400).json({
//         message: "email is required",
//       });
//     }

//     // 🔴 INVALID EMAIL FORMAT
//     const emailError = issues.find(
//       (i) =>
//         i.code === ZodIssueCode.invalid_string &&
//         i.path[0] === "email"
//     );

//     if (emailError) {
//       return res.status(400).json({
//         message: "Invalid email address",
//       });
//     }

//     // 🔴 SAFE FALLBACK
//     return res.status(400).json({
//       message: issues.at(0)?.message ?? "Validation error",
//     });
//   }

//   console.error(err);

//   return res.status(500).json({
//     message: "Internal server error",
//   });
// }

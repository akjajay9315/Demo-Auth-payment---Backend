// import { z } from "zod";

// export const signupSchema = z.object({
//   username: z.string().min(3),
//   email: z.string().email(),
//   password: z.string().min(6),
// });

// // export const loginSchema = z.object({
// //   email: z.string().email(),
// //   password: z.string().min(6),
// // });

// export const loginSchema = z
//   .object({
//     email: z.string().email(),

//     password: z.string().min(6).optional(),
//     otp: z.string().length(6).optional(),
//   })
//   .refine(
//     (data) => data.password || data.otp,
//     {
//       message: "Either password or otp is required",
//       path: ["password"],
//     }
//   );

// export const sendOtpSchema = z.object({
//   email: z.string().email(),
// });

// export const verifyOtpSchema = z.object({
//   email: z.string().email(),
//   otp: z.string().length(6),
// });

import { z } from "zod";

/**
 * Helpers
 */
const requiredString = (field: string) =>
  z.preprocess(
    (val) => (val === undefined || val === null ? "" : val),
    z.string().min(1, `${field} is required`)
  );

const requiredEmail = z.preprocess(
  (val) => (val === undefined || val === null ? "" : val),
  z
    .string()
    .min(1, "Email is required")
    .email("Invalid email format")
);

export const signupSchema = z.object({
  username: requiredString("Username").refine(
    (v) => v.length >= 3,
    "Username must be at least 3 characters"
  ),

  email: requiredEmail,

  password: requiredString("Password").refine(
    (v) => v.length >= 6,
    "Password must be at least 6 characters"
  ),
});

export const loginSchema = z
  .object({
    email: requiredEmail,
    password: z.string().min(6).optional(),
    otp: z.string().length(6).optional(),
  })
  .refine((data) => data.password || data.otp, {
    message: "Either password or otp is required",
    path: ["password"],
  });


export const sendOtpSchema = z.object({
  email: requiredEmail,
});

export const verifyOtpSchema = z.object({
  email: requiredEmail,
  otp: requiredString("OTP").refine(
    (v) => v.length === 6,
    "OTP must be exactly 6 digits"
  ),
});

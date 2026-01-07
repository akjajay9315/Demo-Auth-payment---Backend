// import { signupSchema, loginSchema } from "./auth.schema.js";
// import { UserRepository } from "./user.repository.js";
// import { AuthService } from "./auth.service.js";

// export class AuthController {
//   constructor(
//     private userRepo: UserRepository,
//     private authService: AuthService
//   ) {}

//   signup = async (req: any, res: any) => {
//     const data = signupSchema.parse(req.body);

//     const exists = await this.userRepo.findByEmail(data.email);
//     if (exists) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const password = await this.authService.hash(data.password);

//     const [user] = await this.userRepo.create({
//       ...data,
//       password,
//     });

//     res.json({ id: user.id, email: user.email });
//   };

//   login = async (req: any, res: any) => {
//     const data = loginSchema.parse(req.body);

//     const user = await this.userRepo.findByEmail(data.email);
//     if (!user) return res.status(401).json({ message: "Invalid credentials" });

//     const valid = await this.authService.compare(
//       data.password,
//       user.password
//     );
//     if (!valid) return res.status(401).json({ message: "Invalid credentials" });

//     const token = this.authService.sign({
//       id: user.id,
//       email: user.email,
//       role: user.role,
//     });

//     res.json({ token });
//   };

//   getUsers = async (req: any, res: any) => {
//     const users = await this.userRepo.findAll(req.query);
//     res.json({ users });
//   };
// }


import type { Request, Response } from "express";
// another way is to import requesthandler 
import { signupSchema, loginSchema, sendOtpSchema, verifyOtpSchema} from "./auth.schema.js";
import { generateOtp, otpExpiry } from "../../utils/otp.js";

import { UserRepository } from "./user.repository.js";
import { AuthService } from "./auth.service.js";
import type { OtpRepository } from "./otp.repository.js";

export const AuthController = (
  userRepo: UserRepository,
  authService: AuthService,
  otpRepo: OtpRepository
) => {

  const signup = async (req: Request, res: Response) => {
    const data = signupSchema.parse(req.body);

    const exists = await userRepo.findByEmail(data.email);
    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const password = await authService.hash(data.password);

    const [user] = await userRepo.create({
      ...data,
      password,
    });

    res.json({ id: user.id, email: user.email });
  };

const login = async (req: Request, res: Response) => {
  const { email, password, otp } = loginSchema.parse(req.body);

  const user = await userRepo.findByEmail(email);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // 🔐 LOGIN WITH PASSWORD
  if (password && !otp) {
    const valid = await authService.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
  }

  // 🔑 LOGIN WITH OTP
  else if (otp && !password) {
    const validOtp = await otpRepo.findValidOtp(user.id, otp);
    if (!validOtp) {
      return res.status(401).json({ message: "Invalid or expired OTP" });
    }

    await otpRepo.deleteByUser(user.id);
  }

  // ❌ both provided
  else {
    return res.status(400).json({
      message: "Use either password or OTP, not both",
    });
  }

  const token = authService.sign({
    id: user.id,
    email: user.email,
    role: user.role,
  });

  res.json({ token });
};


  const getUsers = async (req: Request, res: Response) => {
    const users = await userRepo.findAll(req.query);
    res.json({ users });
  };

const sendOtp = async (req: Request, res: Response) => {
  // STEP 1: ZOD VALIDATION (FIRST)
  const { email } = sendOtpSchema.parse(req.body);

  // STEP 2: BUSINESS LOGIC
  const user = await userRepo.findByEmail(email);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // STEP 3: OTP LOGIC
  const otp = generateOtp();

  await otpRepo.deleteByUser(user.id);

  await otpRepo.create({
    user_id: user.id,
    otp_code: otp,
    expiry_at: otpExpiry(3),
  });

  res.json({
    message: "OTP sent (valid for 3 min)",
    otp, // dev only
  });
};


  // const verifyOtp = async (req: Request, res: Response) => {
  //   const { email, otp } = verifyOtpSchema.parse(req.body);

  //   const user = await userRepo.findByEmail(email);
  //   if (!user) {
  //     return res.status(404).json({ message: "User not found" });
  //   }

  //   const validOtp = await otpRepo.findValidOtp(user.id, otp);
  //   if (!validOtp) {
  //     return res.status(400).json({ message: "Invalid or expired OTP" });
  //   }

  //   await otpRepo.deleteByUser(user.id);

  //   const token = authService.sign({
  //     id: user.id,
  //     email: user.email,
  //     role: user.role,
  //   });

  //   res.json({ token });
  // };

  return {
    signup,
    login,
    getUsers,
    sendOtp
    // verifyOtp,
  };
};

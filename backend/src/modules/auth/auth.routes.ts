import { Router } from "express";
import { AuthController } from "./auth.controller.js";
import { UserRepository } from "./user.repository.js";
import { AuthService } from "./auth.service.js";
import { auth } from "../../middlewares/auth.js";
import { adminAuth } from "../../middlewares/adminAuth.js";
import { rateLimiter } from "../../middlewares/rateLimiter.js";
import { OtpRepository } from "./otp.repository.js";

const router = Router();

const userRepo = new UserRepository();
const authService = new AuthService();
const otpRepo = new OtpRepository();
const controller = AuthController(userRepo, authService, otpRepo);
// const controller = new AuthController(userRepo, authService); ---- error dega


router.post("/signup", controller.signup);
router.post("/login", controller.login);
router.get("/users", auth, adminAuth, rateLimiter, controller.getUsers);
router.post("/otp/send", controller.sendOtp);
// router.post("/otp/verify", controller.verifyOtp);


export default router;

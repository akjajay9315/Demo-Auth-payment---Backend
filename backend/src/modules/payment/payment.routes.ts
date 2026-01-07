import express from "express";
import { auth } from "../../middlewares/auth.js";
import { PaymentController } from "./payment.controller.js";
import { PaymentService } from "./payment.service.js";
import { PaymentRepository } from "./payment.repository.js";
import { stripeWebhook } from "./webhook.controller.js";

const router = express.Router();

const controller = PaymentController(
    new PaymentService(),
    new PaymentRepository()
);

router.post("/create", auth, controller.createPayment);

router.post("/webhooks/stripe", stripeWebhook);

export default router;

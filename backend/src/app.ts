import express from "express";
import cors from "cors";
import authRoutes from "./modules/auth/auth.routes.js";
import paymentRoutes from "./modules/payment/payment.routes.js";
import { errorMiddleware } from "./middlewares/error.js";

const app = express();

app.use(cors());

app.use(
    "/payments/webhooks/stripe",
    express.raw({ type: "application/json" })
);

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/payments", paymentRoutes);

app.use(errorMiddleware);

export default app;

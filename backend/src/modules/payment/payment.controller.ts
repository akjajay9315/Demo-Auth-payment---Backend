// import type { Request, Response } from "express";
// import { createPaymentSchema } from "./payment.schema.js";
// import { PaymentService } from "./payment.service.js";
// import { PaymentRepository } from "./payment.repository.js";

// export const PaymentController = (
//     paymentService: PaymentService,
//     paymentRepo: PaymentRepository
// ) => {

//     const createPayment = async (req: Request, res: Response) => {
//         const user = req.user!; // 👈 SAME AUTH USER
//         // const { amount } = createPaymentSchema.parse(req.body);
//         const amount = 50000;

//         const intent = await paymentService.createIntent(amount, user.id);

//         await paymentRepo.create({
//             user_id: user.id,
//             stripe_payment_intent_id: intent.id,
//             amount,
//             currency: "inr",
//             status: intent.status,
//         });

//         res.json({
//             clientSecret: intent.client_secret,
//         });
//     };

//     return { createPayment };
// };

import type { Request, Response } from "express";
import { createPaymentSchema } from "./payment.schema.js";
import { PaymentService } from "./payment.service.js";
import { PaymentRepository } from "./payment.repository.js";
import { PaymentStatus } from "./payment.enum.js";

export const PaymentController = (
    paymentService: PaymentService,
    paymentRepo: PaymentRepository
) => {
    const createPayment = async (req: Request, res: Response) => {
        const user = req.user!; // from auth middleware
        // const { amount } = createPaymentSchema.parse(req.body);
        const amount = 50000;


        const session = await paymentService.createCheckoutSession(
            amount,
            user.id
        );

        await paymentRepo.create({
            user_id: user.id,
            stripe_session_id: session.id,
            amount,
            currency: "inr",
            status: PaymentStatus.PENDING,
        });

        res.json({
            checkoutUrl: session.url, // 👈 THIS IS WHAT YOU WANT
        });
    };

    return { createPayment };
};

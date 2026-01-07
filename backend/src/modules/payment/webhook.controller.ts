// // import type { Request, Response } from "express";
// // import Stripe from "stripe";
// // import { stripe } from "../../config/index.js";
// // import { PaymentRepository } from "./payment.repository.js";

// // const paymentRepo = new PaymentRepository();

// // export const stripeWebhook = async (req: Request, res: Response) => {
// //     const sig = req.headers["stripe-signature"] as string;

// //     let event: Stripe.Event;

// //     try {
// //         event = stripe.webhooks.constructEvent(
// //             req.body,
// //             sig,
// //             process.env.STRIPE_WEBHOOK_SECRET!
// //         );
// //     } catch (err) {
// //         return res.status(400).send(`Webhook Error`);
// //     }

// //     if (event.type === "payment_intent.succeeded") {
// //         const intent = event.data.object as Stripe.PaymentIntent;

// //         await paymentRepo.updateStatus(intent.id, intent.status);
// //     }

// //     res.json({ received: true });
// // };

// import type { Request, Response } from "express";
// import Stripe from "stripe";
// import { stripe } from "../../config/stripe.js";
// import { PaymentRepository } from "./payment.repository.js";

// const repo = new PaymentRepository();

// export const stripeWebhook = async (req: Request, res: Response) => {
//     const sig = req.headers["stripe-signature"] as string;

//     let event: Stripe.Event;

//     try {
//         event = stripe.webhooks.constructEvent(
//             req.body,
//             sig,
//             process.env.STRIPE_WEBHOOK_SECRET!
//         );
//     } catch {
//         return res.status(400).send("Webhook verification failed");
//     }

//     const intent = event.data.object as Stripe.PaymentIntent;

//     if (event.type === "payment_intent.succeeded") {
//         await repo.updateStatus(intent.id, "paid");
//     }

//     if (event.type === "payment_intent.payment_failed") {
//         await repo.updateStatus(intent.id, "failed");
//     }

//     res.json({ received: true });
// };





// or---------------



import type { Request, Response } from "express";
import Stripe from "stripe";
import { stripe } from "../../config/stripe.js";
import { PaymentRepository } from "./payment.repository.js";
import { PaymentStatus } from "./payment.enum.js";

const paymentRepo = new PaymentRepository();
export const stripeWebhook = async (req: Request, res: Response) => {
    console.log("🔥 STRIPE WEBHOOK ENDPOINT HIT");

    const sig = req.headers["stripe-signature"] as string;
    console.log("🔑 Stripe signature:", sig);

    let event: Stripe.Event;

    try {
        console.log("📦 Raw body type:", typeof req.body);

        event = stripe.webhooks.constructEvent(
            req.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET!
        );

        console.log("✅ Webhook verified");
        console.log("📨 Event type:", event.type);
    } catch (err) {
        console.error("❌ Webhook verification failed:", err);
        return res.status(400).send("Webhook verification failed");
    }

    if (event.type === "checkout.session.completed") {
        console.log("🎯 checkout.session.completed received");

        const session = event.data.object as Stripe.Checkout.Session;
        console.log("🆔 Session ID:", session.id);

        const existingPayment = await paymentRepo.findBySessionId(session.id);
        console.log("🗄️ Existing payment:", existingPayment);

        if (existingPayment.length > 0) {
            console.log("✏️ Updating status to COMPLETED");

            const updateResult =
                await paymentRepo.updateStatusBySessionId(
                    session.id,
                    PaymentStatus.COMPLETED
                );

            console.log("✅ Update result:", updateResult);
        } else {
            console.log("⚠️ No payment found for session:", session.id);
        }
    }

    res.json({ received: true });
};

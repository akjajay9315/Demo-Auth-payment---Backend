// import { stripe } from "../../config/index.js";

// export class PaymentService {
//     async createIntent(amount: number, userId: number) {
//         return stripe.paymentIntents.create({
//             amount: amount * 100,
//             currency: "inr",
//             metadata: {
//                 userId: String(userId),
//             },
//         });
//     }
// }

import { stripe } from "../../config/stripe.js";

export class PaymentService {
    async createCheckoutSession(amount: number, userId: number) {
        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: ["card"],

            line_items: [
                {
                    price_data: {
                        currency: "inr",
                        product_data: {
                            name: "Demo Payment",
                        },
                        unit_amount: amount * 100, // rupees → paise
                    },
                    quantity: 1,
                },
            ],

            success_url: "http://localhost:3000/payment-success",
            cancel_url: "http://localhost:3000/payment-cancel",

            metadata: {
                userId: String(userId),
            },
        });

        return session;
    }
}

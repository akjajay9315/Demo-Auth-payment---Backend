// import { db } from "../../db/knex.js";

// export class PaymentRepository {
//     create(data: any) {
//         return db("payments").insert(data).returning("*");
//     }

//     updateStatus(intentId: string, status: string) {
//         return db("payments")
//             .where({ stripe_payment_intent_id: intentId })
//             .update({ status });
//     }
// }
// filepath: /home/global-nodes/Projects1/AuthProject_Typescript/backend/src/modules/payment/payment.repository.ts

import { db } from "../../db/knex.js";
import { PaymentStatus } from "./payment.enum.js";

export class PaymentRepository {
    async create(data: {
        user_id: number;
        stripe_session_id: string;
        amount: number;
        currency: string;
        status: PaymentStatus;
    }) {
        try {
            console.log("Inserting payment data:", data);
            const result = await db("payments").insert(data).returning("*");
            console.log("Insert result:", result);
            return result;
        } catch (error) {
            console.error("Error inserting payment:", error);
            throw error;
        }
    }

    async updateStatusBySessionId(
        stripeSessionId: string,
        status: PaymentStatus
    ) {
        console.log(`Updating status for session ${stripeSessionId} to ${status}`);
        const result = await db("payments")
            .where({ stripe_session_id: stripeSessionId })
            .update({ status })
            .returning("*");
        console.log("Update result:", result);
        return result;
    }

    async findByUser(userId: number) {
        return db("payments")
            .where({ user_id: userId })
            .orderBy("created_at", "desc");
    }

    async findBySessionId(stripeSessionId: string) {
        return db("payments")
            .where({ stripe_session_id: stripeSessionId });
    }
}
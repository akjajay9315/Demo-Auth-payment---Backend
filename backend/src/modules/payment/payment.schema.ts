import { z } from "zod";

export const createPaymentSchema = z.object({
    amount: z.number().min(1),
});

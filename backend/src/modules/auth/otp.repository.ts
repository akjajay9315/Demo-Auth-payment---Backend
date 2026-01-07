// import { db } from "../../db/knex.js";

// export class OtpRepository {
//   create(data: {
//     user_id: number;
//     otp_code: string;
//     expiry_at: Date;
//   }) {
//     return db("otp_auth").insert(data);
//   }

//   findValidOtp(user_id: number, otp_code: string) {
//     return db("otp_auth")
//       .where({ user_id, otp_code })
//       .andWhere("expiry_at", ">", new Date())
//       .first();
//   }

//   deleteByUser(user_id: number) {
//     return db("otp_auth").where({ user_id }).del();
//   }
// }

import { db } from "../../db/knex.js";

export class OtpRepository {
  deleteByUser(userId: number) {
    return db("otp_auth").where({ user_id: userId }).del();
  }

  create(data: {
    user_id: number;
    otp_code: string;
    expiry_at: Date;
  }) {
    return db("otp_auth").insert(data);
  }

  findValidOtp(userId: number, otp: string) {
    return db("otp_auth")
      .where({ user_id: userId, otp_code: otp })
      .andWhere("expiry_at", ">", new Date())
      .first();
  }
}

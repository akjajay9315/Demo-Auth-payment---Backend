// import { db } from "../../db/knex.js";

// export class UserRepository {
//   findByEmail(email: string) {
//     return db("users").where({ email }).first();
//   }

//   create(data: any) {
//     return db("users").insert(data).returning("*");
//   }

//   findAll({
//     search,
//     sort = "id",
//     order = "asc",
//   }: {
//     search?: string;
//     sort?: string;
//     order?: "asc" | "desc";
//   }) {
//     const query = db("users").select("id", "username", "email", "role");

//     if (search) {
//       query.where("email", "ilike", `%${search}%`);
//     }

//     return query.orderBy(sort, order);
//   }
// }

import { db} from "../../db/knex.js";

export class UserRepository {
  findByEmail(email: string) {
    return db("users").where({ email }).first();
  }

  create(data: any) {
    return db("users").insert(data).returning("*");
  }

  findAll({
    search,
    sort = "id",
    order = "asc",
  }: {
    search?: string;
    sort?: string;
    order?: "asc" | "desc";
  }) {
    const query = db("users").select("id", "username", "email", "role");

    if (search) {
      query.where("email", "ilike", `%${search}%`);
    }

    return query.orderBy(sort, order);
  }
}

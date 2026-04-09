import { Elysia } from "elysia"

export const messages = new Elysia({ prefix: "/messages" })
  .get("/", async () => {
    return { messsage: "Hello from Elysia.js in Next.js!" }
  })
  .post("/", async () => {
    return {}
  })

import { Elysia } from "elysia"

export const projects = new Elysia({ prefix: "/projects" }).post(
  "/",
  async () => {
    return { messsage: "Hello from Elysia.js in Next.js!" }
  }
)

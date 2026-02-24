import { createTRPCRouter } from "./procedure";
import { exampleRouter } from "./routes/example";
import { subscriptionRouter } from "./routes/subscription";

export const appRouter = createTRPCRouter({
  example: exampleRouter,
  subscription: subscriptionRouter,
});

export type AppRouter = typeof appRouter;

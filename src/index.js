import fastify from "fastify";
import { listPageController } from "./controllers/listPageController.js";

const server = fastify({
  logger: true,
});

server.get("/health", (request, reply) => {
  return reply.send("ok");
});

server.get("/list", listPageController);

server.listen({
  port: 3000,
});

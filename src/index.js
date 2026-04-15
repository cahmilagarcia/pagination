import fastify from "fastify";

const server = fastify({
  logger: true,
});

server.get("/health", (request, reply) => {
  return reply.send("ok");
});

server.listen({
  port: 3000,
});

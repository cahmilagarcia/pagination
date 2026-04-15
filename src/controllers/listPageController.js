import fastify from "fastify";
import { Eta } from "eta";
import { eta } from "../support.js";
import { readFile, writeFile } from "fs/promises";

export const listPageController = async (request, reply) => {
  const listOfProducts = JSON.parse(
    await readFile("./storage/products.json", "utf-8"),
  );
  console.log(listOfProducts);
  const { id, name, description, price } = listOfProducts;

  const html = eta.render("base", { listOfProducts, name, description, price });

  reply.header("content-type", "text/html");
  return reply.send(html);
};

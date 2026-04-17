import fastify from "fastify";
import { Eta } from "eta";
import { eta } from "../support.js";
import { readFile, writeFile } from "fs/promises";

export const listPageController = async (request, reply) => {
  const listOfProducts = JSON.parse(
    await readFile("./storage/products.json", "utf-8"),
  );

  const page = parseInt(request.query.page ?? 1);
  const pageSize = 10;

  const pageLimit = Math.ceil(listOfProducts.length / pageSize);

  const tenItens = listOfProducts.slice(pageSize * (page - 1), page * pageSize);

  const html = eta.render("base", {
    listOfProducts: tenItens,
    page,
    pageLimit,
  });

  reply.header("content-type", "text/html");
  return reply.send(html);
};

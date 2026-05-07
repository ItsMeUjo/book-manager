import Fastify from "fastify";
import cors from "@fastify/cors";
import { randomUUID } from "crypto";
import { z } from "zod";

const app = Fastify();

app.register(cors, { origin: "*" });

type Book = {
  id: string;
  title: string;
  author: string;
  publishedYear: number;
};

const books: Book[] = [];

// schema validação
const createBookSchema = z.object({
  title: z.string(),
  author: z.string(),
  publishedYear: z.number(),
});

// criar livro
app.post("/books", async (request, reply) => {
  const data = createBookSchema.parse(request.body);

  const newBook: Book = {
    id: randomUUID(),
    ...data,
  };

  books.push(newBook);

  return reply.status(201).send(newBook);
});

// listar livros
app.get("/books", async (request) => {
  const { title } = request.query as { title?: string };

  if (title) {
    return books.filter((b) =>
      b.title.toLowerCase().includes(title.toLowerCase())
    );
  }

  return books;
});

app.listen({ port: 3333 }).then(() => {
  console.log("API rodando em http://localhost:3333");
});
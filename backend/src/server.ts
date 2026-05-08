import Fastify from "fastify";
import cors from "@fastify/cors";
import { randomUUID } from "crypto";
import { z } from "zod";

const app = Fastify();

app.register(cors, {
  origin: "*",
  methods: ["GET", "POST", "DELETE"],
});

type Book = {
  id: string;
  title: string;
  author: string;
  publishedYear: number;
};

let books: Book[] = [];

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

app.delete("/books/:id", async (request, reply) => {
  const { id } = request.params as { id: string };

  console.log("ID recebido para deletar:", id);

  const bookIndex = books.findIndex((book) => book.id === id);

  if (bookIndex === -1) {
    return reply.status(404).send({ message: "Book not found" });
  }

  books.splice(bookIndex, 1);

  return reply.status(204).send();
});
app.listen({ port: 3333, host: "0.0.0.0" }).then(() => {
  console.log("API rodando em http://localhost:3333");
});
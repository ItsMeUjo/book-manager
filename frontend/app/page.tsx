"use client";

import { useEffect, useState } from "react";
import { getBooks, createBook } from "../services/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Book = {
  id: string;
  title: string;
  author: string;
  publishedYear: number;
};

export default function Home() {
  const [books, setBooks] = useState<Book[]>([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadBooks(titleSearch?: string) {
    setLoading(true);

    const data = await getBooks(titleSearch);

    setBooks(data);
    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title || !author || !year) {
      alert("Preencha todos os campos");
      return;
    }

    await createBook({
      title,
      author,
      publishedYear: Number(year),
    });

    setTitle("");
    setAuthor("");
    setYear("");

    loadBooks(search);
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-4xl font-bold">Gerenciador de Livros</h1>
          <p className="text-zinc-400 mt-2">
            Aplicação FullStack utilizando Next.js, Fastify e Typescript.
          </p>
        </div>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white">
              Cadastrar Livro
            </CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                placeholder="Título"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />

              <Input
                placeholder="Autor"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />

              <Input
                placeholder="Ano de Publicação"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                type="number"
              />

              <Button type="submit" className="w-full">
                Cadastrar Livro
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-white">
              Lista de Livros
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <Input
              placeholder="Busca por título"
              value={search}
              onChange={(e) => {
                const value = e.target.value;
                setSearch(value);
                loadBooks(value);
              }}
            />
            {loading ? (
              <p className="text-zinc-400">Carregando...</p>
            ) : books.length === 0 ? (
              <p className="text-zinc-400">
                Nenhum livro encontrado.
              </p>
            ) : (
              <div className="space-y-3">
                {books.map((book) => (
                  <Card
                    key={book.id}
                    className="bg-zinc-800 border-zinc-700"
                  >
                    <CardContent className="pt-6">
                      <h2 className="font-semibold text-lg text-white">
                        {book.title}
                      </h2>

                      <p className="text-zinc-300">
                        {book.author}
                      </p>

                      <p className="text-zinc-500 text-sm">
                        Publicado em {book.publishedYear}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
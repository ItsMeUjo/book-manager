"use client";

import { useEffect, useState } from "react";
import { getBooks, createBook, deleteBook } from "../services/api";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  BookOpen,
  PlusCircle,
  Search,
  Calendar,
  User,
  Trash2,
} from "lucide-react";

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

    toast.success("Livro cadastrado com sucesso");

    setTitle("");
    setAuthor("");
    setYear("");

    loadBooks(search);
  }

  async function handleDelete(id: string) {
    await deleteBook(id);

    toast.success("Livro removido");

    loadBooks(search);
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5 text-sm text-zinc-400">
            <BookOpen size={16} className="text-zinc-300" />
            FullStack Challenge
          </div>

          <h1 className="text-5xl font-bold tracking-tight">
            Gerenciador de Livros
          </h1>

          <p className="text-zinc-400 text-lg">
            Digite as informações do livro e clique em "Cadastrar Livro" para adicioná-lo à lista. Use a barra de busca para filtrar os livros por título.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6">
          <Card className="bg-zinc-900/80 backdrop-blur border-zinc-800 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white">
                Cadastrar Livro
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input className="h-11 bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-500 focus-visible:ring-zinc-500"
                  placeholder="Título"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

                <Input className="h-11 bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-500 focus-visible:ring-zinc-500"
                  placeholder="Autor"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                />

                <Input className="h-11 bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-500 focus-visible:ring-zinc-500"
                  placeholder="Ano de Publicação"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  type="number"
                />

                <Button
                  type="submit"
                  className="
                    w-full
                    h-11
                    text-base
                    font-medium
                    gap-2
                    bg-white
                    text-black
                    hover:bg-zinc-200
                    transition-colors
                  "
                >
                  <PlusCircle size={18} className="text-black" />
                  Cadastrar Livro
                </Button>
              </form>
            </CardContent>
          </Card>
          
          <Card className="bg-zinc-900/80 backdrop-blur border-zinc-800 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white">
                Lista de Livros
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 z-10"
                />

                <Input className="bg-zinc-950 border-zinc-700 text-white placeholder:text-zinc-500 focus-visible:ring-zinc-500 pl-10"

                  placeholder="Busca por título"
                  value={search}
                  onChange={(e) => {
                    const value = e.target.value;
                    setSearch(value);
                    loadBooks(value);
                  }}
                />
              </div>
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
                      className="
                        bg-zinc-800/80
                        backdrop-blur
                        border-zinc-700
                        shadow-2xl
                        hover:bg-zinc-800
                        hover:border-zinc-500
                        hover:-translate-y-1
                        hover:shadow-zinc-950/50
                        transition-all
                        duration-200
                        cursor-pointer
                      "
                    >
                      <CardContent className="pt-5 flex items-center justify-between gap-6">
                        <div className="space-y-2">
                          <h2 className="font-semibold text-lg text-white flex items-center gap-2">
                            <BookOpen size={18} className="text-white" />
                            {book.title}
                          </h2>

                          <p className="text-zinc-300 flex items-center gap-2">
                            <User size={16} className="text-zinc-400" />
                            {book.author}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 ml-auto">
                          <div className="flex items-center gap-2 text-sm text-zinc-400">
                            <Calendar size={14} className="text-zinc-400" />
                            <span 
                              className="
                                text-zinc-500
                                text-sm
                                flex
                                items-center
                                gap-2
                                justify-end
                                "
                                >Publicado em
                            </span>

                            <span className="text-white font-medium">
                              {book.publishedYear}
                            </span>
                          </div>
                        </div>

                        <Button
                          variant="ghost"
                          className="
                            text-zinc-500
                            hover:text-red-400
                            hover:bg-red-500/10
                          "
                          size="icon"
                          onClick={() => handleDelete(book.id)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
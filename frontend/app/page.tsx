"use client";

import { useEffect, useState } from "react";
import { getBooks, createBook } from "../services/api";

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

  async function loadBooks(title?: string) {
    setLoading(true);
    const data = await getBooks(title);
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

    loadBooks();
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <main style={{ padding: 20 }}>
      <h1>Gerenciador de Livros</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          placeholder="Buscar por título"
          value={search}
          onChange={(e) => {
            const value = e.target.value;
            setSearch(value);
            loadBooks(value);
          }}
        />
        <input
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Autor"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <input
          placeholder="Ano"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <button type="submit">Cadastrar</button>
      </form>

    {loading ? (
      <p>Carregando...</p>
    ) : (
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} - {book.author} ({book.publishedYear})
          </li>
        ))}
      </ul>
    )}

    {books.length === 0 ? (
      <p>Nenhum livro encontrado</p>
    ) : (
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.title} - {book.author} ({book.publishedYear})
          </li>
        ))}
      </ul>
    )}
    </main>
  );
}
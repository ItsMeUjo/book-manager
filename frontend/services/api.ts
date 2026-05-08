const API_URL = "http://localhost:3333";

type CreateBookData = {
  title: string;
  author: string;
  publishedYear: number;
};

export async function getBooks(title?: string) {
  const url = title
    ? `${API_URL}/books?title=${encodeURIComponent(title)}`
    : `${API_URL}/books`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Erro ao buscar livros");
  }
  
  return response.json();
}

export async function createBook(data: CreateBookData) {
  const response = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Erro ao cadastrar livro");
  }

  return response.json();
}

export async function deleteBook(id: string) {
  const response = await fetch(`${API_URL}/books/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Erro ao deletar livro");
  }
}
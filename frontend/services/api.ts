const API_URL = "http://localhost:3333";

export async function getBooks(title?: string) {
  const url = title
    ? `http://localhost:3333/books?title=${title}`
    : `http://localhost:3333/books`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  return res.json();
}

export async function createBook(data: {
  title: string;
  author: string;
  publishedYear: number;
}) {
  const res = await fetch(`${API_URL}/books`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}
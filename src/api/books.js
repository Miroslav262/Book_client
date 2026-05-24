const API = "http://localhost:3000";

export async function getAllBooks() {
  const res = await fetch(`${API}/books`);
  return res.json();
}

export async function getBook(id) {
  const res = await fetch(`${API}/books/${id}`);
  return res.json();
}

export async function addBook(book) {
  const res = await fetch(`${API}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
  return res.json();
}

export async function buyBook(id) {
  return fetch(`${API}/books/${id}/buy`, { method: "POST" });
}

export async function proposeExchange(id, data) {
  return fetch(`${API}/books/${id}/exchange`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

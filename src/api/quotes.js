export async function getQuotes(bookId) {
  const res = await fetch(`http://localhost:3000/books/${bookId}/quotes`);
  return res.json();
}

export async function addQuote(bookId, userId, text) {
  return fetch(`http://localhost:3000/books/${bookId}/quotes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": userId
    },
    body: JSON.stringify({ text })
  });
}

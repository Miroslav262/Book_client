export async function getReviews(bookId) {
  const res = await fetch(`http://localhost:3000/books/${bookId}/reviews`);
  return res.json();
}

export async function addReview(bookId, userId, text) {
  return fetch(`http://localhost:3000/books/${bookId}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-User-Id": userId
    },
    body: JSON.stringify({ text })
  });
}

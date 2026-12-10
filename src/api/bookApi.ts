export const fetchApiHandler = async (isbn: string) => {
  const res = await fetch(`/api/search?isbn=${encodeURIComponent(isbn)}`);

  return await res.json();
};

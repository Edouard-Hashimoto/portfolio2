export default defineEventHandler(async (event) => {
  const auth = getCookie(event, 'portfolio_auth');
  if (auth !== 'authenticated') {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
  }

  const db = useDb();
  const body = await readBody(event);
  const { title, description, image_url, link, technologies, status_type } = body;

  const stmt = db.prepare('INSERT INTO projects (title, description, image_url, link, technologies, status_type) VALUES (?, ?, ?, ?, ?, ?)');
  const result = stmt.run(title, description, image_url, link, technologies, status_type);

  return { id: result.lastInsertRowid };
});

export default defineEventHandler(async (event) => {
  const auth = getCookie(event, 'portfolio_auth');
  if (auth !== 'authenticated') {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
  }

  const db = useDb();
  const body = await readBody(event);
  const { id, title, description, image_url, link, technologies, status_type } = body;

  await db.execute({
    sql: 'UPDATE projects SET title = ?, description = ?, image_url = ?, link = ?, technologies = ?, status_type = ? WHERE id = ?',
    args: [title, description, image_url, link, technologies, status_type, id]
  });

  return { success: true };
});

export default defineEventHandler(async (event) => {
  const auth = getCookie(event, 'portfolio_auth');
  if (auth !== 'authenticated') {
    throw createError({ statusCode: 401, statusMessage: 'Unauthorized' });
  }

  const db = useDb();
  const { id } = getQuery(event);

  try {
    db.prepare('DELETE FROM projects WHERE id = ?').run(id);
    return { success: true };
  } catch (error) {
    throw createError({ statusCode: 500, statusMessage: 'Failed to delete project' });
  }
});

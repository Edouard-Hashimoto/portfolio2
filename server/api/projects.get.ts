export default defineEventHandler((event) => {
  const db = useDb();
  try {
    const projects = db.prepare('SELECT * FROM projects ORDER BY created_at DESC').all();
    return projects;
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch projects from database',
    });
  }
});

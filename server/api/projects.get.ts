export default defineEventHandler(async (event) => {
  const db = useDb();
  try {
    const result = await db.execute('SELECT * FROM projects ORDER BY created_at DESC');
    return result.rows;
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch projects from database',
    });
  }
});

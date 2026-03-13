export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const body = await readBody(event);
  const { username, password } = body;

  if (username === config.adminUsername && password === config.adminPassword) {
    setCookie(event, 'portfolio_auth', 'authenticated', {
      httpOnly: false, // Set to false to allow client-side reading if needed, safer for basic dev
      secure: false, // Disable secure in dev to avoid issues on localhost
      maxAge: 60 * 60 * 24, // 1 day
      path: '/'
    });
    return { success: true };
  }

  throw createError({
    statusCode: 401,
    statusMessage: 'Identifiants invalides',
  });
});

export async function onRequest(context) {
  const response = await context.next();
  if (response.status === 404) {
    return Response.redirect(new URL("/", context.request.url).toString(), 301);
  }
  return response;
      }

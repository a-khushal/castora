import { auth } from "@/lib/auth"; // path to your auth file
import { toNextJsHandler } from "better-auth/next-js";

const handler = toNextJsHandler(auth);

export const { POST, GET } = {
  POST: async (req: Request) => {
    console.log('Auth POST request:', req.url);
    try {
      return await handler.POST(req);
    } catch (error) {
      console.error('Auth POST error:', error);
      return new Response('Internal Server Error', { status: 500 });
    }
  },
  GET: async (req: Request) => {
    console.log('Auth GET request:', req.url);
    try {
      return await handler.GET(req);
    } catch (error) {
      console.error('Auth GET error:', error);
      return new Response('Internal Server Error', { status: 500 });
    }
  },
};
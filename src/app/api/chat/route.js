import { handleChat } from "@/actions/handleChat";

export async function POST(req) {
  const { message } = await req.json();
  const response = await handleChat(message);
  return Response.json({ response });
}

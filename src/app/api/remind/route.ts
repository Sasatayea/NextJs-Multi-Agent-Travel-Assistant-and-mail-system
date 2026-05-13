import { NextResponse } from "next/server";
import { runReminderAgent } from "@/lib/agents/reminderAgent";

export async function POST(req: Request) {
  try {
    const { prompt, email } = await req.json();
    const targetEmail = email || process.env.USER_EMAIL || 'example@gmail.com';

    if (!prompt) {
      return NextResponse.json({ success: false, message: 'Prompt is required' }, { status: 400 });
    }

    const result = await runReminderAgent(prompt, targetEmail);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Remind API Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

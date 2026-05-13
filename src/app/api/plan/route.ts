import { NextResponse } from "next/server";
import { geminiPlanningAgent } from "@/lib/agents/geminiPlanner";

export async function POST(req: Request) {
  try {
    const { task } = await req.json();

    if (!task) {
      return NextResponse.json({ success: false, message: 'Task is required' }, { status: 400 });
    }

    const result = await geminiPlanningAgent(task);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Plan API Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

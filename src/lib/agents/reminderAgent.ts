import OpenAI from 'openai';
import { scheduleReminder } from '../scheduler';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const tools: OpenAI.Chat.Completions.ChatCompletionTool[] = [
  {
    type: 'function',
    function: {
      name: 'schedule_reminder_email',
      description: 'Schedules and sends a reminder email at a future date and time.',
      parameters: {
        type: 'object',
        properties: {
          task: {
            type: 'string',
            description: 'The reminder task/message.',
          },
          remind_at: {
            type: 'string',
            description: 'Future date/time in ISO format (e.g. 2026-05-11T15:00:00Z).',
          },
          email: {
            type: 'string',
            description: 'Recipient email address.',
          },
        },
        required: ['task', 'remind_at', 'email'],
      },
    },
  },
];

async function handleToolCall(toolCall: OpenAI.Chat.Completions.ChatCompletionMessageToolCall) {
  if (toolCall.type !== 'function') {
    return { success: false, message: 'Invalid tool call' };
  }

  const args = JSON.parse(toolCall.function.arguments);
  const { task, remind_at, email } = args;
  const reminderDate = new Date(remind_at);

  if (isNaN(reminderDate.getTime())) {
    return { success: false, message: `❌ Error: Invalid date format provided: "${remind_at}".` };
  }

  if (reminderDate.getTime() <= Date.now()) {
    return { success: false, message: `❌ Error: Scheduled time (${reminderDate.toLocaleString()}) must be in the future.` };
  }

  scheduleReminder(reminderDate, task, email);

  return {
    success: true,
    message: `Successfully scheduled: "${task}"`,
    task,
    remind_at: reminderDate.toLocaleString(),
    email
  };
}

export async function runReminderAgent(userPrompt: string, userEmail: string) {
  console.log(`\n🔍 Received Prompt: "${userPrompt}"`);
  console.log(`📧 For Email: "${userEmail}"`);

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: `You are an AI reminder assistant. 
          Current time: ${new Date().toISOString()}.
          Extract the task and time from the user prompt.
          The recipient email is: ${userEmail}.
          IMPORTANT:
          - Always use the 'schedule_reminder_email' tool.
          - Use the provided email "${userEmail}" as the recipient.
          - Ensure the 'remind_at' time is in the future.`
        },
        { role: 'user', content: userPrompt }
      ],
      tools: tools,
      tool_choice: 'auto',
    });

    const message = response.choices[0].message;

    if (message.tool_calls) {
      const results = [];
      for (const toolCall of message.tool_calls) {
        if (toolCall.type === 'function') {
          console.log(`🤖 AI Tool Call: ${toolCall.function.name}`);
          console.log(`🤖 Arguments: ${toolCall.function.arguments}`);
          const result = await handleToolCall(toolCall);
          results.push(result);
        }
      }
      return results[0];
    } else {
      console.log(`🤖 AI Response (No Tool): ${message.content}`);
      return { success: false, message: message.content };
    }
  } catch (error: any) {
    console.error('❌ Agent Error:', error.message);
    return { success: false, message: 'Agent encountered an error.' };
  }
}

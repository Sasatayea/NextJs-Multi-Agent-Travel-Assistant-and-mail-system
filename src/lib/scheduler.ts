import * as schedule from 'node-schedule';
import { sendEmail } from './mail';

export function scheduleReminder(reminderDate: Date, task: string, email: string) {
  console.log('\n---------------------------------------------------');
  console.log('📌 REMINDER SCHEDULED');
  console.log(`📧 To: ${email}`);
  console.log(`📝 Task: ${task}`);
  console.log(`⏰ Time: ${reminderDate.toLocaleString()}`);
  console.log('---------------------------------------------------\n');

  schedule.scheduleJob(reminderDate, async () => {
    console.log(`\n⏰ [Time Reached] Sending email for: "${task}"`);
    
    const html = `
      <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px; max-width: 600px; margin: auto;">
          <h2 style="color: #333;">Hello!</h2>
          <p>This is your AI agent reminding you to:</p>
          <div style="background: #f4f4f9; padding: 20px; border-radius: 10px; font-size: 1.2em; font-weight: bold; border-left: 5px solid #D4AF37; color: #1e1b4b;">
              ${task}
          </div>
          <p style="margin-top: 20px; color: #666; font-size: 0.9em;">Scheduled for: ${reminderDate.toLocaleString()}</p>
          <p style="margin-top: 10px; color: #999; font-size: 0.8em;">Have a productive day!</p>
      </div>
    `;

    await sendEmail({
      to: email,
      subject: `⏰ Reminder: ${task}`,
      html: html,
    });
  });
}

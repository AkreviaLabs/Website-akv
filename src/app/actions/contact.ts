"use server";

import { Resend } from "resend";
import { parseContact } from "@/lib/contact";

export async function sendContactEmail(
  formData: FormData
): Promise<{ success: true; mock?: true } | { error: string }> {
  const parsed = parseContact(formData);
  if (!parsed.ok) return { error: parsed.error };
  const { name, contact, contactKind, message, source } = parsed.value;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log("Mock email (no RESEND_API_KEY):", parsed.value);
    return { success: true, mock: true };
  }

  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!from || !to) {
    console.error("CONTACT_FROM_EMAIL or CONTACT_TO_EMAIL is not set");
    return { error: "Failed to send. Please email us directly." };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      ...(contactKind === "email" ? { replyTo: contact } : {}),
      subject: `Website enquiry from ${name} (${source})`,
      text: `Name: ${name}\nContact (${contactKind}): ${contact}\nSource: ${source}\n\nMessage:\n${message}`,
    });
    if (error) {
      console.error("Resend Error:", error);
      return { error: "Failed to send. Please try again or email us directly." };
    }
    return { success: true };
  } catch (error) {
    console.error("Server Error:", error);
    return { error: "Failed to send. Please try again." };
  }
}

export type ContactInput = {
  name: string;
  contact: string;
  contactKind: "email" | "phone";
  message: string;
  source: string;
};

const EMAIL_RE = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/;

const MAX = { name: 100, contact: 120, source: 80, message: 5000 } as const;
const TOO_LONG = "That's a bit long. Please shorten it a little.";

function raw(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v : "";
}

// Single-line fields: any CR/LF/control character becomes one space.
function line(fd: FormData, key: string): string {
  return raw(fd, key).replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
}

// Message: keep newlines, drop other control characters.
function multiline(fd: FormData, key: string): string {
  return raw(fd, key)
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, "")
    .trim();
}

export function parseContact(
  fd: FormData
): { ok: true; value: ContactInput } | { ok: false; error: string } {
  const name = line(fd, "name");
  const contact = line(fd, "contact");
  const message = multiline(fd, "message");
  const source = (line(fd, "source") || "contact").slice(0, MAX.source);

  if (!name || !contact || !message) {
    return {
      ok: false,
      error: "Please fill in your name, how to reach you, and what's slowing you down.",
    };
  }

  if (name.length > MAX.name || contact.length > MAX.contact || message.length > MAX.message) {
    return { ok: false, error: TOO_LONG };
  }

  if (EMAIL_RE.test(contact)) {
    return { ok: true, value: { name, contact, contactKind: "email", message, source } };
  }

  const stripped = contact.replace(/[+\-()\s]/g, "");
  if (/^\d{7,15}$/.test(stripped)) {
    return { ok: true, value: { name, contact, contactKind: "phone", message, source } };
  }

  return {
    ok: false,
    error: "Please enter an email address or phone number we can reach you on.",
  };
}

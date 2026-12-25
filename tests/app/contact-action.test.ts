import { sendContactEmail } from "@/app/actions/contact";

const sent: Record<string, unknown>[] = [];
vi.mock("resend", () => ({
  Resend: class {
    emails = { send: async (args: Record<string, unknown>) => { sent.push(args); return { error: null }; } };
  },
}));

const fd = (o: Record<string, string>) => { const f = new FormData(); Object.entries(o).forEach(([k, v]) => f.set(k, v)); return f; };

beforeEach(() => { sent.length = 0; });
afterEach(() => vi.unstubAllEnvs());

test("phone contact sends without replyTo to CONTACT_TO_EMAIL", async () => {
  vi.stubEnv("RESEND_API_KEY", "re_x");
  vi.stubEnv("CONTACT_TO_EMAIL", "to@akrevia.in");
  vi.stubEnv("CONTACT_FROM_EMAIL", "site@akrevia.in");
  expect(await sendContactEmail(fd({ name: "A", contact: "9876543210", message: "x" }))).toEqual({ success: true });
  expect(sent[0].to).toEqual(["to@akrevia.in"]);
  expect(sent[0].from).toBe("site@akrevia.in");
  expect(sent[0].replyTo).toBeUndefined();
  expect(sent[0].subject).toBe("Website enquiry from A (contact)");
});

test("email contact sets replyTo", async () => {
  vi.stubEnv("RESEND_API_KEY", "re_x");
  vi.stubEnv("CONTACT_TO_EMAIL", "to@akrevia.in");
  vi.stubEnv("CONTACT_FROM_EMAIL", "site@akrevia.in");
  await sendContactEmail(fd({ name: "A", contact: "a@b.co", message: "x" }));
  expect(sent[0].replyTo).toBe("a@b.co");
});

test("mock without key", async () => {
  vi.stubEnv("RESEND_API_KEY", "");
  vi.spyOn(console, "log").mockImplementation(() => {});
  expect(await sendContactEmail(fd({ name: "A", contact: "a@b.co", message: "x" }))).toEqual({ success: true, mock: true });
});

test("invalid returns error", async () => expect(await sendContactEmail(fd({ name: "", contact: "", message: "" }))).toHaveProperty("error"));

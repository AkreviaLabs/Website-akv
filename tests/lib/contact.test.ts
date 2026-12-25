import { parseContact } from "@/lib/contact";

const fd = (o: Record<string, string>) => { const f = new FormData(); Object.entries(o).forEach(([k, v]) => f.set(k, v)); return f; };
test("phone only ok", () => { const r = parseContact(fd({ name: "A", contact: "+91 98765-43210", message: "Orders in Excel" })); expect(r.ok && r.value.contactKind).toBe("phone"); });
test("email ok", () => { const r = parseContact(fd({ name: "A", contact: "a@b.co", message: "x" })); expect(r.ok && r.value.contactKind).toBe("email"); });
test("whitespace rejected", () => expect(parseContact(fd({ name: "  ", contact: "a@b.co", message: "x" })).ok).toBe(false));
test("garbage contact rejected", () => { const r = parseContact(fd({ name: "A", contact: "call me", message: "x" })); expect(!r.ok && r.error).toMatch(/email address or phone/); });
test("source default", () => { const r = parseContact(fd({ name: "A", contact: "a@b.co", message: "x" })); expect(r.ok && r.value.source).toBe("contact"); });

test("newline in name collapsed", () => { const r = parseContact(fd({ name: "A\r\nBcc: x", contact: "a@b.co", message: "x" })); expect(r.ok && r.value.name).toBe("A Bcc: x"); });
test("control chars collapsed in contact and source", () => { const r = parseContact(fd({ name: "A", contact: "a@b.co", message: "x", source: "a\nb" })); expect(r.ok && r.value.source).toBe("a b"); });
test("message keeps newlines, strips other control chars", () => { const r = parseContact(fd({ name: "A", contact: "a@b.co", message: "l1\nl2\u0007" })); expect(r.ok && r.value.message).toBe("l1\nl2"); });
test("over-long name rejected", () => { const r = parseContact(fd({ name: "a".repeat(101), contact: "a@b.co", message: "x" })); expect(!r.ok && r.error).toMatch(/bit long/); });
test("over-long contact and message rejected", () => {
  expect(parseContact(fd({ name: "A", contact: "a".repeat(121) + "@b.co", message: "x" })).ok).toBe(false);
  expect(parseContact(fd({ name: "A", contact: "a@b.co", message: "x".repeat(5001) })).ok).toBe(false);
});
test("over-long source truncated", () => { const r = parseContact(fd({ name: "A", contact: "a@b.co", message: "x", source: "s".repeat(200) })); expect(r.ok && r.value.source).toHaveLength(80); });
test("comma in email rejected", () => expect(parseContact(fd({ name: "A", contact: "a,b@c.d", message: "x" })).ok).toBe(false));

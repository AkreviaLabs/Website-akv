import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/contact-form";

const send = vi.fn();
vi.mock("@/app/actions/contact", () => ({ sendContactEmail: (fd: FormData) => send(fd) }));

test("network failure shows an error and re-enables the button", async () => {
  send.mockRejectedValueOnce(new Error("network"));
  render(<ContactForm />);
  await userEvent.type(screen.getByLabelText("Name"), "A");
  await userEvent.type(screen.getByLabelText("Email or phone"), "a@b.co");
  await userEvent.type(screen.getByLabelText(/slowing/), "x");
  await userEvent.click(screen.getByRole("button", { name: "Send message" }));
  expect(await screen.findByText(/Something went wrong sending that\. Please email admin@akrevia\.in or message us on WhatsApp\./)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Send message" })).toBeEnabled();
});

import { render, screen } from "@testing-library/react";
import { ContactContent } from "@/components/contact-content";

vi.mock("@/components/booking/cal-embed", () => ({
  CalEmbed: ({ calLink }: { calLink: string }) => <div data-testid="cal" data-link={calLink} />,
}));

test("no cal link: form at top, no embed", () => {
  render(<ContactContent calLink={null} source="x" />);
  expect(screen.getByLabelText("Email or phone")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Book a free 30-min call" })).toBeInTheDocument();
  expect(screen.queryByTestId("cal")).toBeNull();
  expect(document.querySelector("iframe")).toBeNull();
  expect(document.querySelector("#book")).not.toBeNull();
});

test("cal link: embed in #book, form still available", () => {
  render(<ContactContent calLink="akrevia/intro" source="nav" />);
  expect(document.querySelector("#book [data-testid=cal]")).not.toBeNull();
  expect(screen.getByLabelText("Email or phone")).toBeInTheDocument();
  expect(document.querySelector('input[name="source"]')).toHaveValue("nav");
});

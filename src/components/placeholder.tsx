import { hasTodo } from "@/lib/content-guard";

// Makes unconfirmed copy easy to spot on non-production deploys.
export function Placeholder({ text }: { text: string }) {
  if (!hasTodo(text)) return <>{text}</>;
  return <mark className="bg-sky-100 text-foreground">{text}</mark>;
}

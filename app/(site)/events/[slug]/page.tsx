import Detail from "./detail";
import { historyEvents } from "@/lib/events";
import { seed } from "@/lib/seed";
type Params = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  return {
    title:
      [...historyEvents, ...seed.events].find((e) => e.id === slug)?.title ||
      "Gathering preview",
  };
}
export default async function Page({ params }: Params) {
  return <Detail slug={(await params).slug} />;
}

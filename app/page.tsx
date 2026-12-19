import { OS } from "@/components/os/OS";
import { SeoIndex } from "./SeoIndex";

export default function Home() {
  return (
    <>
      <SeoIndex />
      <OS initial={[]} />
    </>
  );
}

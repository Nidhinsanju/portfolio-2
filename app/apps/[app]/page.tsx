import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { apps, getApp } from "@/lib/apps";
import { OS } from "@/components/os/OS";
import { SeoIndex } from "../../SeoIndex";

type Props = { params: Promise<{ app: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return apps.filter((a) => !a.id.startsWith("project:")).map((a) => ({ app: a.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const meta = getApp((await params).app);
  if (!meta) return {};
  return { title: meta.title, description: meta.description, alternates: { canonical: meta.route } };
}

export default async function AppPage({ params }: Props) {
  const id = (await params).app;
  if (!getApp(id)) notFound();
  return (
    <>
      <SeoIndex />
      <OS initial={[id]} />
    </>
  );
}

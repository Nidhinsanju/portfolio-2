import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { OS } from "@/components/os/OS";
import { SeoIndex } from "../../SeoIndex";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } };
}

export default async function ProjectPage({ params }: Props) {
  const slug = (await params).slug;
  if (!projects.some((p) => p.slug === slug)) notFound();
  return (
    <>
      <SeoIndex />
      <OS initial={[`project:${slug}`]} />
    </>
  );
}

import type { Metadata } from "next";
import { CatDetailClient } from "@/components/CatDetailClient";

export const metadata: Metadata = {
  title: "Détail — La Ronronnerie",
  description: "Admirez les détails d'une chatte partagée par la communauté.",
};

interface CatDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function CatDetailPage({ params }: CatDetailPageProps) {
  const { id } = await params;
  return <CatDetailClient id={id} />;
}

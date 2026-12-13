import React from "react";
import HeaderSpacer from "@/components/layout/header/HeaderSpacer";
import { notFound } from "next/navigation";

export const instant = false;

const validSlugs = ["chairs", "beds", "sofas", "all-furniture"];

type Props = {
  params: Promise<{ slug: string }>;
};

const Page = async ({ params }: Props) => {
  const { slug } = await params;

  if (!validSlugs.includes(slug)) {
    notFound();
  }
  return (
    <div className="flex flex-1 flex-col bg-black">
      <div className="p-5">page</div>
    </div>
  );
};

export default Page;

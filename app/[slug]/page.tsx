import { notFound } from "next/navigation";
import CategoryPage from "@/components/plp/CategoryPage";
import ProductPage from "@/components/pdp/ProductPage";
import { getPageBySlug } from "@/lib/db/queries/page";
import { capitalize, capitalizeWords } from "@/lib/utils";
import type {
  CategoryPageBySlugReturn,
  ProductPageBySlugReturn,
} from "@/types/db";
import { Suspense } from "react";
import type { Metadata } from "next";

type Props = PageProps<"/[slug]">;

type SharedMetadataOptions = {
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  path: string;
  imageAlt: string;
};

const buildSharedMetadata = ({
  metaTitle,
  metaDescription,
  ogImage,
  path,
  imageAlt,
}: SharedMetadataOptions): Metadata => {
  const image = new URL(ogImage, process.env.MEDIA_URL).toString();

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: path,
      siteName: "Cosmic Furniture",
      locale: "en_GB",
      type: "website",
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [image],
    },
  };
};

const buildCategoryMetadata = (
  category: CategoryPageBySlugReturn,
  slug: string,
): Metadata => {
  const { name, metaTitle, metaDescription, ogImage } = category;
  const displayName = capitalize(name);

  return {
    ...buildSharedMetadata({
      metaTitle,
      metaDescription,
      ogImage,
      path: `/${slug}`,
      imageAlt: `${displayName} collection`,
    }),
    category: name,
    keywords: [
      "Cosmic Furniture",
      `${displayName} furniture`,
      `luxury ${displayName}`,
      `designer ${displayName}`,
      `modern luxury ${displayName}`,
      `futuristic ${displayName}`,
      `premium ${displayName}`,
    ],
  };
};

const buildProductMetadata = (product: ProductPageBySlugReturn): Metadata => {
  const {
    name,
    slug,
    model,
    modelLabel,
    eyebrow,
    category,
    benefits,
    metaTitle,
    metaDescription,
    ogImage,
  } = product;

  const categoryName = capitalize(category.name);
  const displayName = capitalizeWords(name);
  const displayEyebrow = capitalize(eyebrow);
  const displayModel =
    modelLabel.trim() || capitalizeWords(model.replace(/-/g, " "));

  return {
    ...buildSharedMetadata({
      metaTitle,
      metaDescription,
      ogImage,
      path: `/${slug}`,
      imageAlt: `${displayName} - ${displayEyebrow}`,
    }),
    category: category.name,
    keywords: [
      "Cosmic Furniture",
      displayName,
      `${displayName} ${categoryName}`,
      `${displayModel} ${categoryName}`,
      displayEyebrow,
      ...benefits.map(({ title }) => title),
      `luxury ${categoryName}`,
      "designer furniture",
    ],
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) return {};

  if (page.type === "category") {
    return buildCategoryMetadata(page.data, slug);
  }

  return buildProductMetadata(page.data);
}

const PageContent = async ({ params, searchParams }: Props) => {
  const { slug } = await params;
  const page = await getPageBySlug(slug);

  if (!page) notFound();

  if (page.type === "category") {
    return (
      <CategoryPage
        category={page.data}
        slug={slug}
        searchParams={searchParams}
      />
    );
  }

  return <ProductPage product={page.data} />;
};

const Page = (props: Props) => {
  return (
    <Suspense fallback={null}>
      <PageContent {...props} />
    </Suspense>
  );
};

export default Page;

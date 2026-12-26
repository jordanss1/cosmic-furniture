import { notFound } from "next/navigation";
import { Suspense } from "react";
import CategoryFallback from "@/components/plp/CategoryFallback";
import CategoryPage from "@/components/plp/CategoryPage";
import ErrorPage from "@/components/layout/ErrorPage";
import ProductFallback from "@/components/pdp/ProductFallback";
import ProductPage from "@/components/pdp/ProductPage";
import PageFallback from "@/components/layout/PageFallback";
import { hasDatabaseConfig } from "@/lib/db/defer";
import { getPageBySlug } from "@/lib/db/queries/page";
import {
  getCategories,
  getCategoryPageBySlug,
} from "@/lib/db/queries/category";
import { getProductBySlug, getSitemapProducts } from "@/lib/db/queries/product";
import { capitalize, capitalizeWords } from "@/lib/utils";
import type {
  CategoryPageBySlugReturn,
  ProductPageBySlugReturn,
} from "@/types/db";
import type { Metadata } from "next";

type Props = PageProps<"/[slug]">;

const STATIC_PARAMS_PLACEHOLDER = "__static-params-placeholder__";

const normalizeSlug = (slug: string) => slug.replace(/^\/+|\/+$/g, "");

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  const fallbackParams = [{ slug: STATIC_PARAMS_PLACEHOLDER }];

  if (!hasDatabaseConfig()) return fallbackParams;

  try {
    const [categories, products] = await Promise.all([
      getCategories(),
      getSitemapProducts(),
    ]);

    const slugs = new Set<string>();

    for (const { slug } of [...categories, ...products]) {
      const normalizedSlug = normalizeSlug(slug);

      if (normalizedSlug) slugs.add(normalizedSlug);
    }

    return slugs.size > 0
      ? Array.from(slugs, (slug) => ({ slug }))
      : fallbackParams;
  } catch (error) {
    console.error("Failed to generate static params", error);
    return fallbackParams;
  }
}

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
    title: { absolute: metaTitle },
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
    eyebrow,
    categories,
    benefits,
    metaTitle,
    metaDescription,
    ogImage,
  } = product;

  const filteredCategories = categories.filter(
    ({ name, slug }) =>
      slug !== "all-furniture" && name.toLowerCase() !== "all furniture",
  );
  const categoryNames = filteredCategories.map(({ name }) => capitalize(name));
  const primaryCategory = categoryNames[0] ?? "Furniture";
  const displayName = capitalizeWords(name);
  const displayEyebrow = capitalize(eyebrow);
  const displayModel =
    model.label.trim() || capitalizeWords(model.name.replace(/-/g, " "));

  return {
    ...buildSharedMetadata({
      metaTitle,
      metaDescription,
      ogImage,
      path: `/${slug}`,
      imageAlt: `${displayName} - ${displayEyebrow}`,
    }),
    category: filteredCategories.map(({ name }) => name).join(", "),
    keywords: [
      "Cosmic Furniture",
      displayName,
      `${displayName} ${primaryCategory}`,
      `${displayModel} ${primaryCategory}`,
      displayEyebrow,
      ...benefits.map(({ title }) => title),
      ...categoryNames.map((category) => `luxury ${category}`),
      "designer furniture",
    ],
  };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (slug === STATIC_PARAMS_PLACEHOLDER) return {};

  try {
    const page = await getPageBySlug(slug);

    if (!page) return {};

    if (page.type === "category") {
      return buildCategoryMetadata(page.data, slug);
    }

    return buildProductMetadata(page.data);
  } catch (error) {
    console.error("Failed to generate metadata", error);
    return {};
  }
}

const ProductContent = async ({ slug }: { slug: string }) => {
  let product: Awaited<ReturnType<typeof getProductBySlug>>;

  try {
    product = await getProductBySlug(slug);
  } catch (error) {
    console.error("Failed to load product", error);

    return (
      <ErrorPage
        eyebrow="Product unavailable"
        title="This piece drifted out of orbit"
        description="We couldn't load this product. It may no longer be available, its link may have changed, or this may be a temporary error. Explore the collection to find your next statement piece."
      />
    );
  }

  if (!product) notFound();

  return <ProductPage product={product} />;
};

const PageContent = async ({ params, searchParams }: Props) => {
  const { slug } = await params;

  if (slug === STATIC_PARAMS_PLACEHOLDER) notFound();

  let category:
    Awaited<ReturnType<typeof getCategoryPageBySlug>>[number] | undefined;

  try {
    [category] = await getCategoryPageBySlug(slug);
  } catch (error) {
    console.error("Failed to load category", error);

    return (
      <ErrorPage
        eyebrow="Server error"
        title="We couldn’t load this page"
        description="Something went wrong while loading this page. Please try again or explore the full furniture collection."
      />
    );
  }

  if (category) {
    return (
      <Suspense fallback={<CategoryFallback />}>
        <CategoryPage
          category={category}
          slug={slug}
          searchParams={searchParams}
        />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<ProductFallback />}>
      <ProductContent slug={slug} />
    </Suspense>
  );
};

const Page = (props: Props) => {
  return (
    <Suspense fallback={<PageFallback />}>
      <PageContent {...props} />
    </Suspense>
  );
};

export default Page;

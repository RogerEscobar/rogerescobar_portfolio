import Head from "next/head";
import { SITE_URL, SEO_DEFAULTS } from "@/lib/constants";

export default function SEO({ title, description, image, path = "" }) {
  const metaTitle = title ? `${title} — Roger Escobar` : SEO_DEFAULTS.title;
  const metaDescription = description || SEO_DEFAULTS.description;
  const metaImage = image || SEO_DEFAULTS.image;
  const metaUrl = `${SITE_URL}${path}`;

  return (
    <Head>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />

      {/* Open Graph */}
      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Roger Escobar" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />
    </Head>
  );
}

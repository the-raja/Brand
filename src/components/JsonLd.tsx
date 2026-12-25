interface JsonLdProps {
  data: Record<string, unknown>;
}

/**
 * Renders server-side Schema.org JSON-LD structured data for SEO, AEO, and GEO.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

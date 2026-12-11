import { serializeJsonLd, type JsonLd } from "@/lib/seo/structured-data";

export function StructuredDataScript({ data }: { data: JsonLd | JsonLd[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

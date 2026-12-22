/** Facts about a page in schema.org's words, which search engines read and visitors don't see. */
export function StructuredData({ facts }: { facts: object[] }) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": facts });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }}
    />
  );
}

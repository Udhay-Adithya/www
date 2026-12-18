type JsonLdProps = {
    data: unknown;
};

/**
 * Renders schema.org JSON-LD.
 *
 * `<` is escaped so a title or description containing `</script>` cannot
 * break out of the script element.
 */
export default function JsonLd({ data }: JsonLdProps) {
    const json = JSON.stringify(data)
        .replace(/</g, '\\u003c')
        .replace(/\u2028/g, '\\u2028')
        .replace(/\u2029/g, '\\u2029');

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: json }}
        />
    );
}

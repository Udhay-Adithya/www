export default function SectionHeading({
    subHeading,
    heading,
}: {
    subHeading: string;
    heading: string;
}) {
    return (
        <div>
            <p className="text-sm text-secondary">{subHeading}</p>
            <h2 className="text-2xl font-bold">{heading}</h2>
        </div>
    );
}

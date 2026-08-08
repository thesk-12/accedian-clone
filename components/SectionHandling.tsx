interface Props {
  title: string;
  subtitle: string;
}

export default function SectionHeading({
  title,
  subtitle,
}: Props) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-16">
      <h2 className="text-5xl font-bold mb-5">
        {title}
      </h2>

      <p className="text-gray-500">
        {subtitle}
      </p>
    </div>
  );
}
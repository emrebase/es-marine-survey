type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, body, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-4xl"}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-normal text-maritime">{eyebrow}</p>
      ) : null}
      <h2 className="text-4xl font-semibold tracking-normal text-navy sm:text-5xl">{title}</h2>
      {body ? <p className="mt-5 text-lg leading-8 text-mid-gray sm:text-xl">{body}</p> : null}
    </div>
  );
}

type SectionHeadingProps = {
  children: string;
  id?: string;
};

export function SectionHeading({ children, id }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex items-center gap-4" id={id}>
      <span aria-hidden="true" className="h-3.5 w-10 shrink-0 rounded-full bg-gold" />
      <h2 className="font-rubik text-3xl font-semibold uppercase text-heading sm:text-4xl lg:text-5xl">
        {children}
      </h2>
    </div>
  );
}

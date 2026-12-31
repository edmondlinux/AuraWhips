import { site } from "@/content/site";

const { quality } = site;

export function QualityStrip() {
  return (
    <section
      data-reveal="group"
      className="mx-20 mt-80 flex flex-col gap-24 border-y border-rule py-40 capitalize md:mx-40 md:flex-row md:items-center md:gap-40 lg:mx-90 lg:mt-117 lg:min-h-170 lg:gap-121 lg:py-0"
    >
      {quality.points.map((point, i) => (
        <p
          key={point}
          className={`text-18 leading-copy font-medium text-black md:flex-1 lg:flex-none ${i === 0 ? "lg:w-205" : "lg:w-193"}`}
        >
          {point}
        </p>
      ))}
      <p className="font-body text-20 leading-body font-semibold md:flex-[2.5] lg:w-546 lg:flex-none lg:text-24">
        {quality.statement}
      </p>
    </section>
  );
}

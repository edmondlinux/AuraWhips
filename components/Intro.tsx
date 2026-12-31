import { site } from "@/content/site";

const { intro } = site;

export function Intro() {
  return (
    <section
      id="intro"
      className="mt-80 flex scroll-mt-24 flex-col gap-24 px-20 md:px-40 lg:mt-117 lg:min-h-232 lg:flex-row lg:gap-111 lg:px-90"
    >
      <h2 data-split className="text-32 font-medium lg:w-306 lg:shrink-0">
        {intro.title}
      </h2>
      <div className="lg:w-843">
        <p data-words className="text-20 leading-[1.14] text-grey-text md:text-24">
          {intro.text}
        </p>
        <dl
          data-reveal="group"
          className="mt-32 flex max-w-656 justify-between gap-24 md:p-10 lg:mt-48"
        >
          {intro.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-4 ${i === 0 ? "min-w-133" : "w-184"}`}
            >
              <dt className="order-last text-16 text-grey-text">{stat.label}</dt>
              <dd data-count={stat.value} className="text-32 font-medium tabular-nums">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

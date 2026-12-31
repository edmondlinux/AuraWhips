import Image from "next/image";
import { site } from "@/content/site";
import { Faq } from "./Faq";

const { footer } = site;

export function Footer() {
  return (
    <footer className="mt-64 px-20 pb-24 md:px-40 lg:mt-78 lg:px-90">
      <div className="flex flex-col gap-48 lg:min-h-319 lg:flex-row lg:pb-32 lg:justify-between">
        <div className="grid grid-cols-2 gap-24 leading-copy font-medium tracking-[0.06em] capitalize lg:flex lg:gap-126 lg:pt-28 lg:whitespace-nowrap">
          {footer.columns.map((column) => (
            <div key={column.title} className="lg:w-193">
              <h2 className="text-18">{column.title}</h2>
              <ul className="mt-12 flex flex-col text-16 text-grey-text md:mt-31 md:gap-24">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="flex items-center hover:text-green max-md:min-h-44"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Faq />
      </div>

      <div className="mt-48 flex flex-col items-center gap-24 border-t border-rule pt-32 lg:mt-0 lg:min-h-75 lg:flex-row lg:justify-between lg:gap-0">
        <nav aria-label={footer.legalLabel}>
          <ul className="flex flex-wrap items-center justify-center text-16 font-medium tracking-[0.06em] md:gap-16">
            {footer.legal.map((link, i) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`flex items-center p-10 hover:opacity-60 max-md:min-h-44 ${i === 0 ? "lg:px-0" : ""}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-15 font-extralight tracking-[0.06em]">{footer.copyright}</p>
        <ul className="flex items-start gap-12 md:gap-24">
          {footer.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                aria-label={social.label}
                className="flex items-center justify-center hover:opacity-60 max-md:size-44"
              >
                <span
                  className="relative block"
                  style={{
                    width: `calc(${social.size} * var(--spacing))`,
                    height: `calc(${social.size} * var(--spacing))`,
                  }}
                >
                  <span className="absolute" style={{ inset: social.inset ?? 0 }}>
                    <Image src={social.icon} alt="" fill />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

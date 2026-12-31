import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

const { credits } = site;

export const metadata: Metadata = { title: credits.metaTitle };

export default function CreditsPage() {
  const link = "underline underline-offset-4 hover:opacity-70";
  return (
    <main className="mx-auto max-w-720 px-20 py-64 text-18 leading-copy md:px-40">
      <h1 className="text-36 font-semibold">{credits.title}</h1>
      <dl className="mt-32 grid gap-16">
        <div>
          <dt className="text-grey-text">{credits.workLabel}</dt>
          <dd>
            <a className={link} href={credits.workHref}>
              {credits.work}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-grey-text">{credits.authorLabel}</dt>
          <dd>{credits.author}</dd>
        </div>
        <div>
          <dt className="text-grey-text">{credits.licenseLabel}</dt>
          <dd>
            <a className={link} rel="license" href={credits.licenseHref}>
              {credits.license}
            </a>
          </dd>
        </div>
      </dl>
      <p className="mt-32">{credits.note}</p>
      <Link className={`mt-32 inline-block ${link}`} href={credits.back.href}>
        {credits.back.label}
      </Link>
    </main>
  );
}

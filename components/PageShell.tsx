import { Footer } from "./Footer";
import { Header } from "./Header";

/** 1440px canvas with the shared header and footer. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto max-w-[1440px] overflow-x-clip">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

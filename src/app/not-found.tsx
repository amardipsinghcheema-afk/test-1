import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { DICTIONARIES, localizePath } from "@/lib/i18n/dictionaries";
import { getServerLocale } from "@/lib/i18n/server";

export default async function NotFoundPage() {
  const locale = await getServerLocale();
  const dict = DICTIONARIES[locale];
  const isPa = locale === "pa";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-16 sm:px-6">
      <Card className="w-full border-gold/30">
        <CardContent className="space-y-6 p-8 text-center sm:p-10">
          <div className="flex justify-center">
            <BrandLogo variant="horizontal" href={localizePath("/", locale)} />
          </div>
          <p className="font-mono text-xs tracking-[0.25em] text-gold uppercase">404</p>
          <h1 className="font-serif text-3xl text-ivory">
            {isPa ? "ਇਹ ਪੰਨਾ ਨਹੀਂ ਮਿਲਿਆ" : "Page Not Found"}
          </h1>
          <p className="text-sm leading-relaxed text-ivory-muted">
            {isPa
              ? "ਜੋ ਪੰਨਾ ਤੁਸੀਂ ਲੱਭ ਰਹੇ ਹੋ, ਉਹ ਉਪਲਬਧ ਨਹੀਂ ਹੈ ਜਾਂ ਬਦਲ ਦਿੱਤਾ ਗਿਆ ਹੈ।"
              : "The page you requested could not be found. Explore our verified dairy products or return to the homepage."}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href={localizePath("/", locale)}>
              <Button variant="primary" size="md">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{dict.nav.home}</span>
              </Button>
            </Link>
            <Link href={localizePath("/products", locale)}>
              <Button variant="secondary" size="md">
                <Compass className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{dict.nav.exploreProducts}</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

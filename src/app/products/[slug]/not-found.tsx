import { ArrowLeft, PackageX } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { BRAND_INFO } from "@/config/brand";

export default function ProductNotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <Card className="border-gold/30">
        <CardContent className="space-y-5 p-10">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-obsidian text-gold">
            <PackageX className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
            {BRAND_INFO.businessName}
          </p>
          <h1 className="font-serif text-3xl text-ivory sm:text-4xl">
            Dairy Product Not Found
          </h1>
          <p className="text-sm leading-relaxed text-ivory-muted">
            The requested dairy product may not be published yet or its URL may have changed.
            Browse our full dairy catalogue or contact Ranja Dairy Farmer directly.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link href="/products">
              <Button variant="primary" size="md">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Browse Dairy Products</span>
              </Button>
            </Link>
            <Link href="/#enquiry">
              <Button variant="secondary" size="md">
                Customer Enquiry
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

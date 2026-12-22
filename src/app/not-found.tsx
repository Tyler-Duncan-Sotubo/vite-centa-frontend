import Link from "next/link";
import { H1, Text } from "@/components/ui/type";

export default function NotFound() {
  return (
    <section className="section hero bg-ice">
      <div className="wrap stack gap-7">
        <H1>We can’t find that page</H1>
        <Text width="48ch">
          It may have moved when we rebuilt the site. The menu above has everything we do, or you can
          start again from the home page.
        </Text>
        <Link href="/" className="button button-primary">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}

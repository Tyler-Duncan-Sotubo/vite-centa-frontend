import Image from "next/image";
import appStore from "@/assets/badges/app-store.svg";
import googlePlay from "@/assets/badges/google-play.png";
import { LINKS } from "@/lib/site";

export function StoreBadges() {
  return (
    <div className="flex flex-wrap gap-3.5">
      <a href={LINKS.appStore} className="rounded-[9px]">
        <Image src={appStore} alt="Download on the App Store" width={168} height={56} unoptimized />
      </a>
      <a href={LINKS.googlePlay} className="rounded-[9px]">
        <Image src={googlePlay} alt="Get it on Google Play" width={188} height={56} />
      </a>
    </div>
  );
}

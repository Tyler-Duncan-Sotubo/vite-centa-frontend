import Image from "next/image";
import cleverbeam from "@/assets/logos/cleverbeam.png";
import lsaHome from "@/assets/logos/lsa-home.png";
import salescenta from "@/assets/logos/salescenta.png";
import tooxclusive from "@/assets/logos/tooxclusive.png";

const LOGOS = [
  { name: "tooXclusive", src: tooxclusive, width: 98 },
  { name: "LSA Home", src: lsaHome, width: 88 },
  { name: "Cleverbeam", src: cleverbeam, width: 146 },
  { name: "SalesCenta", src: salescenta, width: 150 },
];

export function Customers() {
  return (
    <section className="bg-white px-[clamp(20px,5vw,80px)] pb-[68px] pt-16">
      <div className="wrap flex flex-col items-center gap-[34px] text-center">
        <h2 className="display text-[clamp(23px,2vw,30px)] leading-[1.1] tracking-[-0.03em]">
          Loved by 1,000+ SMEs
        </h2>
        <ul className="flex w-full max-w-[800px] items-center justify-between gap-x-10 gap-y-6 max-[760px]:grid max-[760px]:grid-cols-2 max-[760px]:gap-x-8 max-[760px]:gap-y-9">
          {LOGOS.map(({ name, src, width }) => (
            <li key={name} className="flex items-center justify-center">
              <Image src={src} alt={name} sizes={`${width}px`} style={{ width, height: "auto" }} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

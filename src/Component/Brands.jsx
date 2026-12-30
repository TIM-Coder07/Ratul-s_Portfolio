import Image from "next/image";
import { brands } from "@/data/site";
import hollow from "@/assets/logo/hollowsocks.png";
import liquid from "@/assets/logo/liquidlondon.png";
import mtrx from "@/assets/logo/MTRXlogo.svg";
import primal from "@/assets/logo/primalqueen.png";
import purely from "@/assets/logo/purelynutrient.png";

// The name on the left must match the name in src/data/site.js. No logo here means the name shows as text.
const logos = {
  "Liquid London": liquid,
  "Primal Queen": primal,
  "Hollow Socks": hollow,
  "Purely Nutrient": purely,
  "MTRX Media": mtrx,
};

export default function Brands() {
  return (
    <section className="brands" aria-label="Brands">
      <div className="wrap">
        <p>Worked with</p>
        <ul>
          {brands.map(({ name, href, note }) => {
            const logo = logos[name];
            // Square files have empty space above and below the logo, so those get cropped.
            const square = logo && logo.width / logo.height < 1.5;
            return (
              <li key={name}>
                <a href={href} target="_blank" rel="noreferrer">
                  {logo ? <Image src={logo} alt={name} unoptimized className={square ? "crop" : undefined} /> : <strong>{name}</strong>}
                  {note && <small>{note}</small>}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
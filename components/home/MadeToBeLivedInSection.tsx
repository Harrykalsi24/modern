import ImmersePin from "@/components/interactions/ImmersePin";
import { assetUrl } from "@/lib/assets";
import siteContent from "@/content/site.json";

export default function MadeToBeLivedInSection() {
  return (
    <section
      className="immerse overflow-clip items-center [justify-items:center] h-[100svh] mt-[clamp(72px,10vw,140px)] grid"
      aria-label="Built to power daily life"
    >
      <ImmersePin />
      <div className="immerse__frame overflow-clip w-full h-full relative">
        <figure
          className={
            'immerse__media ph [background:linear-gradient(160deg,#d8cfc2,#a99c89)] relative w-full h-full after:p-3 after:inset-0 after:content-[""] after:text-center after:[font:400_var(--fs-xs)/1.3_var(--font-mono)] after:tracking-[.08em] after:uppercase after:text-[color:var(--c-muted)] after:pointer-events-none after:items-center after:[justify-items:center] after:grid after:absolute after:[background:radial-gradient(60%_55%,#1418125c,#1418121f)]'
          }
          data-label="Modern smart home"
        >
          <img
            src={assetUrl(siteContent.immerse.image)}
            alt={siteContent.immerse.alt}
            width="1536"
            height="1024"
            loading="lazy"
            data-ph=""
            className="object-cover w-full h-full"
          />
        </figure>
        <p
          className="immerse__words inset-0 [font:400_clamp(3rem,_1rem_+_8vw,_9rem)/.92_var(--font-display)] uppercase text-[color:var(--c-cream)] [text-shadow:0_2px_40px_#14181259] pointer-events-none flex-col justify-center items-center flex absolute"
          aria-hidden="true"
        >
          <span data-from="-1" className="block">
            {siteContent.immerse.words[0]}
          </span>
          <span data-from="1" className="block">
            {siteContent.immerse.words[1]}
          </span>
          <span data-from="-1" className="block">
            {siteContent.immerse.words[2]}
          </span>
        </p>
      </div>
    </section>
  );
}

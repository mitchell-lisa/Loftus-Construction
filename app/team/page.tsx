import Image from "next/image";
import PageHead from "@/components/PageHead";
import Speed from "@/components/Speed";
import { team } from "@/lib/site";
import { role } from "@/lib/alloc";
import { meta } from "@/lib/meta";

export const metadata = meta("Team", "The people behind Loftus Construction, heavy civil engineers and contractors in King of Prussia, Pennsylvania.", "/team");

const initials = (n: string) => n.replace(/,.*$/, "").split(" ").filter((w) => /^[A-Z][a-z]/.test(w)).map((w) => w[0]).slice(0, 2).join("");

export default function Team() {
  return (
    <>
      <PageHead title="Team" photo={role.teamHero} />
      <section className="section team-section">
        <ul className="wrap team-grid">
          {team.map((p) => (
            <li key={p.name} className="team-card" data-reveal>
              <div className="team-photo">
                {p.photo ? (
                  <Image src={p.photo} alt={p.name} fill sizes="(min-width:1024px) 24vw, (min-width:640px) 45vw, 100vw" className="object-cover" />
                ) : (
                  <div className="team-plate" aria-hidden>
                    <Speed className="team-speed" />
                    <span className="team-initials">{initials(p.name)}</span>
                  </div>
                )}
              </div>
              <h2 className="h3 mt-5">{p.name}</h2>
              {p.title ? <p className="person-role">{p.title}</p> : null}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

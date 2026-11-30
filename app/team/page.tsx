import PageHead from "@/components/PageHead";
import { firm, teamGroups } from "@/lib/site";
import { role } from "@/lib/alloc";
import { meta } from "@/lib/meta";

export const metadata = meta("Team", "The people at Loftus Construction, heavy civil engineers and contractors in King of Prussia, Pennsylvania.", "/team");

export default function Team() {
  return (
    <>
      <PageHead title="Team" line={firm.tagline} photo={role.teamHero} />
      <section className="section team-section">
        <div className="wrap team-roster">
          {teamGroups.map((g) => (
            <section key={g.name} className="team-group" data-reveal>
              <h2 className="team-group-h">{g.name}</h2>
              <ul>
                {g.people.map((p) => (
                  <li key={p.name} className="team-row">
                    <span className="team-name">{p.name}</span>
                    <span className="team-title">{p.title}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}

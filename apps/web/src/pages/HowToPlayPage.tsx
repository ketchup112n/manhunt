import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { TopBar } from "@/components/layout/TopBar";
import { Card } from "@/components/ui/Card";
import { buttonStyles } from "@/components/ui/Button";
import { usePageMeta } from "@/lib/meta";

const PAGE_TITLE =
  "How to Play Real Life Manhunt: Rules & GPS Pings | themanhunt.in";
const PAGE_DESCRIPTION =
  "Learn the manhunt rules and how to play real life manhunt with friends. Hunters vs runners, 60-minute rounds, and live location pings explained.";

const rules = [
  {
    title: "Two teams",
    body: "Hunters catch every runner. Runners win if one is still free at the end.",
  },
  {
    title: "60 minute round",
    body: "The default length. Hosts can change it before deploying.",
  },
  {
    title: "2 minute prep",
    body: "Runners move out while hunters hold at the staging point.",
  },
  {
    title: "5 minute pings",
    body: "Both teams appear for ten seconds, then the map goes dark.",
  },
  {
    title: "4 digit PIN",
    body: "Hunters tag a caught runner with their private PIN.",
  },
  {
    title: "Optional zone",
    body: "A shrinking play area pulls both teams toward the same ground.",
  },
];

export function HowToPlayPage() {
  usePageMeta(PAGE_TITLE, PAGE_DESCRIPTION, "/how-to-play");

  return (
    <div className="flex min-h-dvh flex-col">
      <TopBar backTo="/" backLabel="Home" />

      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 sm:px-6">
        <article>
          <header className="border-b border-line/70 py-8 sm:py-12">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-runner" />
              <span className="label-mono text-runner">Field guide / manhunt rules</span>
            </div>
            <h1 className="display mt-5 max-w-3xl text-4xl font-bold leading-[0.92] tracking-[-0.02em] text-ink sm:text-6xl">
              How to play <span className="text-runner">real life manhunt</span>
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
              Manhunt is an outdoor hunters vs runners game played in the real
              world. One team tracks, the other survives, and every ping changes
              who knows what. This guide covers how to play real life manhunt:
              the rules, both roles, round length, and how live location works.
            </p>
          </header>

          <section className="border-b border-line/70 py-9">
            <h2 className="display text-2xl font-semibold text-ink sm:text-3xl">
              The manhunt rules at a glance
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {rules.map((rule, index) => (
                <Card key={rule.title} className="p-4">
                  <p className="font-mono text-[9px] tabular text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-semibold uppercase tracking-[0.03em] text-ink">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                    {rule.body}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          <section className="border-b border-line/70 py-9">
            <h2 className="display text-2xl font-semibold text-ink sm:text-3xl">
              What hunters do
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              Hunters work as a squad from the staging point. Each ping shows
              every active runner for about ten seconds, so plan a route and
              close distance. Between pings the map only shows hunter teammates.
              To tag, catch a runner and enter their private PIN. The last runner
              caught ends the manhunt game.
            </p>
          </section>

          <section className="border-b border-line/70 py-9">
            <h2 className="display text-2xl font-semibold text-ink sm:text-3xl">
              What runners do
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              Runners get a short head start: keep moving, stay inside the play
              area, and stay free. Their squad is visible live, and each ping
              shows where hunters were, so use the gaps. Share a 4-digit PIN only
              when caught. If the zone is shrinking, stepping outside exposes
              your live location until you return.
            </p>
          </section>

          <section className="border-b border-line/70 py-9">
            <h2 className="display text-2xl font-semibold text-ink sm:text-3xl">
              How location pings work
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              The game uses live location, not constant tracking. Positions go
              to the other team only during a ping window: every five minutes,
              both teams are revealed for about ten seconds. The reveal is
              symmetrical, so hunters and runners learn the same intel at once.
              Between pings the map shows your team and the last known sites.
              That rhythm makes manhunt with GPS feel like a hunt.
            </p>
          </section>

          <section className="border-b border-line/70 py-9">
            <h2 className="display text-2xl font-semibold text-ink sm:text-3xl">
              Round length and setup
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              A default round runs 60 minutes after a 2-minute prep. The host
              sets the play area, round length, ping interval, and optional zone.
              Teams can be assigned by hand or randomized at about one hunter per
              three runners, with at least two hunters. Create a lobby, share the
              code, and everyone joins on their phone.
            </p>
          </section>

          <section className="py-9">
            <h2 className="display text-2xl font-semibold text-ink sm:text-3xl">
              Outdoor games with friends
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
              Manhunt works best in a park, campus, or quiet neighborhood with
              clear boundaries. Agree on the play area before the first ping,
              respect private property and traffic, and keep the game friendly.
              If you are looking for outdoor games with friends that keep
              everyone moving for an hour, few things beat a well-run manhunt
              round.
            </p>
          </section>

          <section className="pb-12">
            <Card
              corners
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
            >
              <div>
                <p className="label-mono text-runner">Ready to deploy</p>
                <h2 className="display mt-2 text-xl font-semibold text-ink sm:text-2xl">
                  Start a manhunt game
                </h2>
                <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                  Create a lobby, pick your play area, and share the code.
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Link
                  to="/create"
                  className={buttonStyles("primary", "md", "group whitespace-nowrap")}
                >
                  Create a lobby
                  <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/join"
                  className={buttonStyles("secondary", "md", "whitespace-nowrap")}
                >
                  Join with code
                </Link>
              </div>
            </Card>
          </section>
        </article>
      </main>

      <footer className="relative z-10 border-t border-line/70">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-2 px-4 py-4 font-mono text-[8px] uppercase tracking-[0.16em] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>Manhunt / realtime lobby 0.2 beta</span>
          <span className="text-faint/80">Play outdoors. Stay aware. Respect the city.</span>
        </div>
      </footer>
    </div>
  );
}

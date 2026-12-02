import { SiteFrame } from '@/components/site-frame';
import { useDocumentTitle } from '@/hooks/use-document-title';

function ProgramNote({ title, kicker, body, status }: { title: string; kicker: string; body: string; status: string }) {
  useDocumentTitle(`${title} · FutureMinds Robotics`);
  return (
    <SiteFrame>
      <main>
        <section className="noisy bg-[hsl(var(--secondary))] pb-20 pt-32 sm:pt-40">
          <div className="section-wrap max-w-3xl">
            <p className="font-mono-custom text-[10px] tracking-[.14em]">{kicker}</p>
            <h1 className="font-display mt-4 text-5xl font-bold tracking-[-.06em] sm:text-7xl">{title}</h1>
            <p className="mt-6 text-lg leading-relaxed">{body}</p>
            <p className="mt-6 font-mono-custom text-[10px] tracking-[.14em]">{status}</p>
          </div>
        </section>
      </main>
    </SiteFrame>
  );
}

export function ShellPage() {
  return (
    <ProgramNote
      title="Shell Eco-marathon"
      kicker="2027 · INDIANAPOLIS MOTOR SPEEDWAY"
      body="We participate in the Shell Eco-marathon in 2027 at the Indianapolis Motor Speedway. The goal is a student-built vehicle at that event."
      status="SEASON IN PROGRESS"
    />
  );
}

export function VexPage() {
  return (
    <ProgramNote
      title="VEX V5 Robotics"
      kicker="VEX V5"
      body="We participate in VEX V5 Robotics. A season, team number, and results are not listed here yet."
      status="NO SEASON OR RESULTS LISTED YET"
    />
  );
}

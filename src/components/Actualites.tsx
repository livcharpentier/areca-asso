import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { filmsRecents, enTournage, auCinema, aLaTele, vieArenca, type Personne, type FilmActu } from "@/data/actualites";

const Noms = ({ personnes }: { personnes: Personne[] }) => (
  <>
    {personnes.map((p, i) => (
      <span key={p.nom}>
        {i > 0 && ", "}
        {p.slug ? (
          <Link to={`/member/${p.slug}`} className="text-accent hover:underline">{p.nom}</Link>
        ) : (
          p.nom
        )}
      </span>
    ))}
  </>
);

const Equipe = ({ realisateur, premierAssistant, responsables, coachs }: { realisateur: string; premierAssistant?: string; responsables: Personne[]; coachs?: Personne[] }) => (
  <dl className="mt-1.5 space-y-0.5 text-[11px] leading-snug text-muted-foreground">
    <div><dt className="inline font-semibold text-foreground/80">Réal. </dt><dd className="inline">{realisateur}</dd></div>
    {premierAssistant && <div><dt className="inline font-semibold text-foreground/80">1er assistant·e : </dt><dd className="inline">{premierAssistant}</dd></div>}
    <div><dt className="inline font-semibold text-foreground/80">Resp. enfants : </dt><dd className="inline"><Noms personnes={responsables} /></dd></div>
    {coachs && coachs.length > 0 && <div><dt className="inline font-semibold text-foreground/80">Coach : </dt><dd className="inline"><Noms personnes={coachs} /></dd></div>}
  </dl>
);

const CarteFilm = ({ f }: { f: FilmActu }) => (
  <article className="flex-shrink-0 w-[150px]">
    <div className="w-[150px] h-[225px] rounded-lg overflow-hidden shadow-md ring-1 ring-black/5 bg-muted">
      <img src={f.affiche} alt={`Affiche : ${f.titre}`} loading="lazy" className="w-full h-full object-cover" />
    </div>
    <h3 className="mt-2 text-sm font-semibold leading-tight text-foreground">{f.titre}</h3>
    <p className="text-[11px] text-accent font-medium">{f.sortie}</p>
    {f.entrees && <p className="text-[11px] font-semibold text-orange-600">{f.entrees}</p>}
    {f.note && <p className="mt-1 inline-block rounded-md bg-orange-100 px-1.5 py-0.5 text-[11px] font-semibold leading-snug text-orange-700">{f.note}</p>}
    <Equipe realisateur={f.realisateur} premierAssistant={f.premierAssistant} responsables={f.responsables} coachs={f.coachs} />
  </article>
);

// Bandeau qui défile tout seul (s'arrête au survol ou au toucher)
const Bandeau = () => {
  const ref = useRef<HTMLDivElement>(null);
  const pause = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    let dernier = performance.now();
    const pas = (t: number) => {
      const dt = t - dernier;
      dernier = t;
      if (!pause.current && el.scrollWidth > el.clientWidth) {
        el.scrollLeft += dt * 0.03;
        if (el.scrollLeft >= el.scrollWidth / 2) el.scrollLeft -= el.scrollWidth / 2;
      }
      id = requestAnimationFrame(pas);
    };
    id = requestAnimationFrame(pas);
    return () => cancelAnimationFrame(id);
  }, []);
  const stop = () => { pause.current = true; };
  const reprend = () => { pause.current = false; };
  return (
    <div
      ref={ref}
      onMouseEnter={stop}
      onMouseLeave={reprend}
      onTouchStart={stop}
      onTouchEnd={() => setTimeout(reprend, 2500)}
      onFocus={stop}
      onBlur={reprend}
      className="flex gap-5 overflow-x-auto pb-3 [scrollbar-width:thin]"
      aria-label="Films et séries récents de nos membres"
    >
      {[...filmsRecents, ...filmsRecents].map((f, i) => (
        <div key={i} aria-hidden={i >= filmsRecents.length ? true : undefined}>
          <CarteFilm f={f} />
        </div>
      ))}
    </div>
  );
};

const Case = ({ titre, couleur, children }: { titre: string; couleur: string; children: React.ReactNode }) => (
  <div className="rounded-2xl bg-card shadow-sm ring-1 ring-black/5 overflow-hidden flex flex-col">
    <div className={`px-5 py-3 ${couleur}`}>
      <h3 className="text-sm font-bold uppercase tracking-wider">{titre}</h3>
    </div>
    <div className="p-5 space-y-4 flex-1">{children}</div>
  </div>
);

const LigneFilm = ({ titre }: { titre: string }) => {
  const f = filmsRecents.find((x) => x.titre === titre);
  if (!f) return null;
  return (
    <div className="flex gap-3">
      <img src={f.affiche} alt="" loading="lazy" className="w-14 h-20 rounded-md object-cover flex-shrink-0 ring-1 ring-black/5" />
      <div className="min-w-0">
        <p className="text-sm font-semibold leading-tight">{f.titre}</p>
        <p className="text-[11px] text-accent font-medium">{f.sortie}</p>
        <Equipe realisateur={f.realisateur} premierAssistant={f.premierAssistant} responsables={f.responsables} coachs={f.coachs} />
      </div>
    </div>
  );
};

const Actualites = () => (
  <section className="py-12 md:py-16 px-4 bg-secondary/40" aria-labelledby="titre-actualites">
    <div className="container mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent mb-1">Actualités</p>
      <h2 id="titre-actualites" className="text-2xl md:text-3xl font-bold text-[#16213f] mb-1">Nos derniers films</h2>
      <p className="text-muted-foreground mb-6 text-sm md:text-base">Les films et séries sur lesquels nos membres ont accompagné les enfants.</p>

      <Bandeau />

      <div className="grid gap-5 md:grid-cols-3 mt-10">
        <Case titre="En tournage" couleur="bg-[#16213f] text-white">
          {enTournage.length === 0 && (
            <p className="text-sm text-muted-foreground">Les prochains tournages de nos membres seront annoncés ici très bientôt.</p>
          )}
          {enTournage.map((t) => (
            <div key={t.titre}>
              <p className="text-sm font-semibold leading-tight">{t.titre}</p>
              <p className="text-[11px] text-accent font-medium">{t.periode}</p>
              {t.production && <p className="text-[11px] text-muted-foreground">Prod. {t.production}</p>}
              <Equipe realisateur={t.realisateur} premierAssistant={t.premierAssistant} responsables={t.responsables} coachs={t.coachs} />
            </div>
          ))}
        </Case>
        <Case titre="Au cinéma" couleur="bg-accent text-white">
          {auCinema.map((t) => <LigneFilm key={t} titre={t} />)}
        </Case>
        <Case titre="À la télé et en streaming" couleur="bg-orange-500 text-white">
          {aLaTele.map((t) => <LigneFilm key={t} titre={t} />)}
        </Case>
      </div>

      <div className="mt-10">
        <h2 className="text-xl md:text-2xl font-bold text-[#16213f] mb-4">La vie de l&apos;ARENCA</h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {vieArenca.map((b) => {
            const contenu = (
              <div className="flex gap-3 items-start h-full rounded-2xl bg-card p-4 shadow-sm ring-1 ring-black/5 hover:ring-accent/40 transition">
                {b.photo && <img src={b.photo} alt="" loading="lazy" className="w-14 h-[74px] rounded-md object-cover flex-shrink-0" />}
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{b.date}</p>
                  <p className="font-semibold leading-tight">{b.titre}</p>
                  <p className="text-sm text-muted-foreground mt-1">{b.detail}</p>
                </div>
              </div>
            );
            return <li key={b.titre}>{b.lien ? <Link to={b.lien} className="block h-full">{contenu}</Link> : contenu}</li>;
          })}
        </ul>
      </div>
    </div>
  </section>
);

export default Actualites;

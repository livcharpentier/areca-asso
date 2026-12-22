import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import livPhoto from "@/assets/liv-charpentier.png";

type MembreTrombi = {
  actualite?: string;
  id: string;
  name: string;
  slug: string;
  photo: string | null;
  role: string;
  bio: string;
};

const membresStatiques: MembreTrombi[] = [
  { id: "liv-charpentier", name: "Liv Charpentier", slug: "liv-charpentier", photo: livPhoto, role: "Responsable enfants", bio: "Casting figuration et petits rôles, régie.", actualite: "" },
  { id: "eleonore-aguillon", name: "Éléonore Aguillon", slug: "eleonore-aguillon", photo: "/eleonore-aguillon.jpg", role: "Responsable enfants", bio: "Responsable et coach enfants, suivi scolaire, formée à la petite enfance. Casting rôles et figuration." },
  { id: "christophe-denis", name: "Christophe Denis", slug: "christophe-denis", photo: "/christophe-denis.jpg?v=3", role: "Responsable enfants", bio: "Encadrement des enfants acteurs depuis 2006. Comédien, musicien, répétiteur musique." },
  { id: "marine-longuet", name: "Marine Longuet", slug: "marine-longuet", photo: "/marine-longuet.jpg", role: "Responsable enfants", bio: "Assistante réalisation, casting rôles et figuration." },
];

const Members = () => {
  const navigate = useNavigate();

  const membresExemples = membresStatiques;

  const categories = [
    { title: "Responsables des enfants", description: "Encadrement et protection des mineurs sur les tournages", slug: "responsables-enfants" },
    { title: "Animateur/trices (assistant·es responsable enfants)", description: "Encadrants jeunesse", slug: "animateurs" },
  ];

  return (
    <section id="membres" className="pt-24 pb-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <h2 className="text-3xl font-bold text-foreground uppercase tracking-wide">
              Les membres
            </h2>
            <Button className="bg-accent text-white hover:bg-blue-vibrant shadow-lg hover:shadow-xl transition-all hover:scale-105">
              <Search className="w-4 h-4 mr-2" />
              Rechercher un membre
            </Button>
          </div>

          {/* Catégories mises en avant : un clic ouvre la liste des personnes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4">
            {categories.map((category) => {
              const membresCat = membresExemples.filter((m) => category.slug === "responsables-enfants" ? m.role === "Responsable enfants" : m.role !== "Responsable enfants");
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => navigate(`/members/${category.slug}`)}
                  className="group text-left rounded-2xl border-2 border-accent/30 bg-card hover:border-accent hover:shadow-xl transition-all duration-300 p-6 md:p-8 min-h-[230px] flex flex-col justify-between gap-6"
                >
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-primary tracking-wide leading-tight">{category.title.split(" (")[0]}{category.title.includes(" (") && <span className="block text-base md:text-lg font-semibold tracking-normal mt-1">({category.title.split(" (")[1]}</span>}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{category.description}</p>
                  </div>
                  <div>
                    {membresCat.length > 0 && (
                      <div className="flex -space-x-2 mb-4">
                        {membresCat.slice(0, 6).map((m) => (
                          <Avatar key={m.id} className="w-14 h-14 ring-2 ring-background">
                            <AvatarImage src={m.photo || undefined} alt={m.name} className="object-cover" />
                            <AvatarFallback className="bg-accent/20 text-accent text-sm font-bold">{m.name.split(" ").map((n) => n[0]).join("")}</AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-accent">
                        {membresCat.length ? `${membresCat.length} membre${membresCat.length > 1 ? "s" : ""}` : "Bientôt"}
                      </span>
                      <span className="inline-flex items-center text-sm font-semibold text-accent group-hover:translate-x-1 transition-transform">
                        Voir les membres <ChevronRight className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Partenaires (hors association) */}
          <div className="mt-12">
            <h3 className="text-xl font-semibold text-foreground mb-2 uppercase tracking-wide">Nos partenaires</h3>
            <p className="text-sm text-muted-foreground mb-5">
              Ils ne sont pas membres de l'ARENCA, mais nous travaillons souvent à leurs côtés, chacun dans son métier, au service des enfants.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Coachs mineurs", description: "Accompagnent les mineurs dans leur jeu, en lien avec la mise en scène", site: "https://acmafiction.fr/", siteNom: "ACMA Fiction" },
                { title: "Précepteur·rices", description: "Assurent le suivi scolaire des enfants pendant le tournage", site: "https://sites.google.com/view/ecoleaucinema", siteNom: "École au cinéma" },
                { title: "Coordinateur·rices d'intimité", description: "Accompagnent les scènes d'intimité et veillent au consentement et au respect de chacun" },
              ].map((partenaire) => (
                <Card key={partenaire.title} className="border-[#ee7d2b]/40 bg-[#fdf1e7]">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-xl text-[#c25e12] font-semibold tracking-wide leading-relaxed flex items-center justify-between gap-3">
                      <span>{partenaire.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-foreground">{partenaire.description}</p>
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#c25e12] border border-[#ee7d2b]/50 rounded-full px-2 py-0.5">
                        Hors association
                      </span>
                      {(partenaire as { site?: string }).site ? (
                        <a
                          href={(partenaire as { site?: string }).site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-[11px] font-semibold text-white bg-[#ee7d2b] hover:bg-[#c25e12] rounded-full px-2.5 py-0.5 transition-colors"
                        >
                          Voir leur site{(partenaire as { siteNom?: string }).siteNom ? ` : ${(partenaire as { siteNom?: string }).siteNom}` : ""} ↗
                        </a>
                      ) : (
                        <span
                          aria-disabled="true"
                          title="Le lien vers leur site sera ajouté prochainement"
                          className="inline-block text-[11px] font-semibold text-[#c25e12]/60 border border-dashed border-[#ee7d2b]/40 rounded-full px-2 py-0.5 cursor-default"
                        >
                          Site : en cours
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Positionnement de l'ARENCA */}
          <Card className="mt-12 border-border bg-card">
            <CardHeader>
              <CardTitle className="text-xl text-primary font-semibold tracking-wide">
                Notre positionnement
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground leading-relaxed">
                L'ARENCA n'est <strong>pas un syndicat</strong>. Nous intervenons en tant que{" "}
                <strong>consultants</strong> auprès des organisations professionnelles et des
                pouvoirs publics afin d'apporter notre expertise de terrain et d'aider aux
                négociations concernant la reconnaissance du métier de responsable des enfants
                sur les tournages.
              </p>
              <p className="text-sm text-foreground leading-relaxed mt-4">
                Lors de l'adh&#233;sion, chaque nouveau membre, en plus de signer la charte de l'association,
                d&#233;clare sur l'honneur, par &#233;crit, avoir un casier vierge, lui permettant de travailler
                en contact avec des enfants. La v&#233;rification incombe &#224; la production.
                Toute fausse d&#233;claration entra&#238;nerait la radiation du membre.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Members;

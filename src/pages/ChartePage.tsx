import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ChartePage = () => {
  const articles = [
    {
      id: "preambule",
      title: "Préambule",
      content: [
      "La présente charte définit les principes fondamentaux pour adhérer à l’association ARENCA. Elle vise à garantir la protection, le bien-être et l’épanouissement des mineurs.\nL’ARENCA peut reconsidérer l’adhésion d’un membre dont le comportement serait contraire à la charte."
      ]
    },
    {
      id: "article1",
      title: "Article 1 - Principes fondamentaux",
      sections: [
        {
          subtitle: "L'intérêt supérieur de l'enfant",
          items: ["Le responsable des enfants place l'intérêt, la sécurité et le bien-être du mineur au cœur de toutes ses actions et décisions."]
        },
        {
          subtitle: "Le respect de la législation",
          items: ["Le responsable connaît la réglementation en vigueur concernant le travail des mineurs, notamment les durées de travail, les temps de repos et les autorisations nécessaires. Il s'engage à alerter immédiatement la production en cas de non-respect.", "Si aucune mesure n'est prise, le responsable enfant peut alerter les autorités compétentes"]
        },
        {
          subtitle: "La bienveillance et la confidentialité",
          items: ["Le responsable adopte une attitude bienveillante et respectueuse envers l'enfant et sa famille, et garantit la confidentialité des informations personnelles."]
        }
      ]
    },
    {
      id: "article2",
      title: "Article 2 - Engagement envers l'enfant",
      sections: [
        {
          subtitle: "Protection physique et psychologique",
          items: [
            "Veiller à la sécurité physique et morale de l'enfant sur le plateau et lors des déplacements",
            "Être attentif aux signes de fatigue, de stress ou de mal-être",
          ]
        },
        {
          subtitle: "Accompagnement personnalisé",
          items: [
            "S'adapter au rythme, à la personnalité et aux besoins spécifiques et aux limites de chaque enfant",
            "Préparer l'enfant à l'entrée et à la sortie du tournage (transitions école/plateau, fin de tournage)",
          ]
        },
        {
          subtitle: "Préservation de l'équilibre",
          items: [
            "Mettre en place des activités adaptées pendant les temps d'attente",
            "En période scolaire, organiser le suivi scolaire",
          ]
        }
      ]
    },
    {
      id: "article3",
      title: "Article 3 - Engagement envers la famille",
      sections: [
        {
          subtitle: "Communication transparente",
          items: [
            "Informer régulièrement la famille du déroulement du tournage",
            "Être disponible et réactif aux questions et préoccupations",
            "Établir une relation de confiance dès la préparation"
          ]
        },
        {
          subtitle: "Respect des valeurs familiales",
          items: [
            "Prendre en compte les souhaits et les limites fixées par les parents, tout en respectant la législation",
            "Dans le cadre du tournage, toute décision importante concernant l'enfant doit être discutée avec les représentants légaux et l'enfant si possible"
          ]
        }
      ]
    },
    {
      id: "article4",
      title: "Article 4 - Engagement envers la production",
      sections: [
        {
          subtitle: "Professionnalisme",
          items: [
            "Assurer une présence constante et fiable auprès de l'enfant sans créer un lien de dépendance",
            "Tenir à jour un récapitulatif des temps de travail / repos / suivi scolaire",
          ]
        },
        {
          subtitle: "Coordination et médiation avec les équipes artistiques et techniques",
          items: [
            "Faire le lien entre la famille, l'enfant et chaque département concerné. S'assurer de la bonne transmission des informations liées à l'analyse des risques (alimentation, relation aux animaux, etc…)",
            "Anticiper et résoudre les situations conflictuelles",
            "Planifier et coordonner la logistique et les conditions matérielles d'accueil : transport, hébergement, repas (loge dédiée, espace de repos, restauration adaptée, transport sécurisé)",
            "Constituer et superviser une équipe d'animation/trice si nécessaire",
            "Être attentif aux liens affectifs qui se créent naturellement entre l'enfant et les équipes"
          ]
        }
      ]
    },
    {
      id: "article5",
      title: "Article 5 - Compétences et formation continue",
      content: [
        "Le responsable des enfants s'engage à maintenir et développer ses compétences professionnelles :"
      ],
      items: [
        "Se tenir informé des évolutions législatives et réglementaires",
      "Développer ses connaissances en psychologie de l'enfant",
        "Échanger avec ses pairs sur les bonnes pratiques"
      ]
    },
    {
      id: "article6",
    title: "Article 6 - Déontologie professionnelle",
    items: [
      "Maintenir une position neutre dans les relations professionnelles",
      "Ne pas favoriser ses intérêts personnels au détriment de l'enfant",
      "Traiter tous les intervenants et les enfants avec respect et professionnalisme et refuser toute forme de discrimination ou de comportement inapproprié",
      "Reconnaître les limites de son intervention et orienter vers des professionnels adaptés si nécessaire (psychologue, médecin, etc.)",
      "Ne pas se substituer aux parents dans leur rôle éducatif",
    ],
    sections: [
      {
        subtitle: "Engagement de vigilance",
        items: [
          "En cas de situation préoccupante, informer immédiatement la production et les parents"
        ]
      }
    ]
  },
  {
    id: "article7",
      title: "Article 7 - Engagement de vigilance",
      items: [
        "Si la sécurité ou le bien-être de l'enfant est en danger, alerter immédiatement la production",
      ]
    },
    {
      id: "article7",
      title: "Article 7 - Analyse et prévention des risques",
      content: [
        "Conformément au référentiel professionnel du métier (CPNEF de l'audiovisuel / AFDAS), le responsable des enfants conduit en amont et pendant le tournage une analyse formalisée des risques :"
      ],
      sections: [
        {
          subtitle: "En amont du tournage",
          items: [
            "Analyser le scénario et les scènes impliquant l'enfant",
          "Identifier les risques (lieux de tournage, horaires...)",
          "Si nécessaire, inviter la production à solliciter d'autres intervenants (coach, régleur cascade, psychologue, coordinateur d'intimité, dresseur animalier…)"
          ]
        },
        {
          subtitle: "Pendant le tournage",
          items: [
            "Réévaluer en continu les risques au regard des modifications de planning ou de mise en scène",
            "Documenter les incidents et les mesures mises en place"
          ]
        }
      ]
    },
    {
      id: "article8",
      title: "Article 8 - Accompagnement post-tournage",
      items: [
        "Rester disponible et à l'écoute des questionnements de l'enfant et de sa famille après la fin du tournage, notamment lors des périodes de promotion et de sortie du film",
        "Être attentif aux retombées émotionnelles que peut vivre l'enfant à son retour à la vie quotidienne et scolaire",
        "Durant la promotion et la sortie du film, rester attentif aux éventuelles difficultés que peut rencontrer l'enfant et sa famille : réactions à l'école, attention des médias, des réseaux sociaux, etc. Orienter vers des professionnels adaptés si nécessaire",
        "Veiller à la reprise scolaire en se renseignant sur d'éventuels écarts, et si nécessaire, alerter la production pour la mise en place de cours de remise à niveau"
      ]
    },
    {
      id: "article9",
      title: "Article 9 - L'animateur/trice",
      items: [
        "Lors de l'adhésion, chaque animateur/trice déclare sur l'honneur, par écrit, avoir un casier judiciaire vierge. La vérification incombe à la production. Toute fausse déclaration entraînerait la radiation du membre.",
        "L'animateur/trice intervient en soutien du responsable des enfants et exerce ses missions sous sa supervision directe. Il/elle peut être amené(e) à assister toutes les missions précédemment citées.",
        "Il/elle rend régulièrement compte au responsable des enfants de toute observation, difficulté ou situation préoccupante.",
        "Il/elle ne prend aucune décision engageant l'enfant, la famille ou la production sans en référer préalablement au responsable des enfants, sauf urgence mettant en jeu la sécurité de l'enfant.",
        "Il/elle adhère pleinement aux principes fondamentaux énoncés dans la présente charte et s'engage à conduire son action dans le même esprit de protection, de bienveillance et de professionnalisme envers l'enfant, dans la limite de son périmètre d'intervention."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bangers text-foreground tracking-wide mb-4">
                Charte du Responsable des Enfants
              </h1>
              <p className="text-xl text-accent font-semibold tracking-wide">
                dans le Cinéma et l'Audiovisuel
              </p>
            </div>

            <div className="space-y-6">
              {articles.map((article) => {
                return (
                  <Card
                    key={article.id}
                    id={article.id}
                    className="border-accent/20 bg-card hover:border-accent/50 transition-all duration-300"
                  >
                    <CardHeader>
                      <CardTitle className="text-xl md:text-2xl text-primary">
                        {article.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {article.content && (
                        <div className="space-y-4">
                          {article.content.map((paragraph, idx) => (
                            <p key={idx} className="text-foreground leading-relaxed">
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      )}

                      {article.items && (
                        <ul className="space-y-2 text-foreground">
                          {article.items.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-accent mt-1.5">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {article.sections && (
                        <div className="space-y-6">
                          {article.sections.map((section, idx) => (
                            <div key={idx}>
                              <h3 className="font-semibold text-lg mb-3 text-accent">
                                {section.subtitle}
                              </h3>
                              <ul className="space-y-2 text-foreground">
                                {section.items.map((item, itemIdx) => (
                                  <li key={itemIdx} className="flex items-start gap-2">
                                    <span className="text-accent mt-1.5">•</span>
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="mt-12 p-6 border border-border rounded-lg bg-card">
              <p className="text-muted-foreground mb-6">
                Date : <span className="inline-block w-40 border-b border-foreground/30" />
              </p>
              <p className="text-foreground font-medium">
                Signature du responsable des enfants :
                <span className="inline-block w-64 ml-2 border-b border-foreground/30" />
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ChartePage;

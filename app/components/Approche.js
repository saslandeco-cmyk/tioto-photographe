"use client";

import { useState, Fragment } from "react";
import styles from "./Approche.module.css";

const DEFAULT_INTRO_1 =
  "Il y a des journées que l'on aimerait pouvoir revivre encore et encore. Un regard échangé pendant la cérémonie, les larmes de joie d'un parent, les éclats de rire des témoins, une étreinte inattendue ou encore cette ambiance incroyable qui s'installe lorsque la soirée commence… Un mariage est fait de centaines de petits instants qui, mis bout à bout, racontent une grande histoire : la vôtre.";

const DEFAULT_INTRO_2 =
  "C'est justement ce que j'aime dans mon métier de photographe de mariage. Bien au-delà de réaliser de belles images, mon envie est de vous permettre de retrouver, à travers chaque photographie, les émotions et l'atmosphère de cette journée si particulière.";

const DEFAULT_INTRO_3 =
  "Si vous recherchez un photographe de mariage en Gironde ou un professionnel pour réaliser vos photos de mariage à Bordeaux, je vous invite à découvrir mon approche : un reportage vivant, spontané et authentique, où les émotions ont toujours leur place.";

const DEFAULT_SUBTITLE_1 =
  "Photographe de mariage en Gironde : raconter votre journée sans la dénaturer";

const DEFAULT_INTRO_4 =
  "Chaque mariage est différent. Certains couples organisent une grande réception dans un domaine viticole, d'autres préfèrent une cérémonie intimiste entourés de leurs proches. Il y a les mariages élégants, les ambiances champêtres, les journées décontractées et les soirées qui se terminent au petit matin.";

const DEFAULT_INTRO_5 =
  "Mais quelle que soit votre façon de célébrer votre union, une chose reste essentielle : profiter pleinement de votre journée.";

const DEFAULT_INTRO_6 =
  "Mon approche photographique repose sur cette idée. Je privilégie le reportage plutôt que les mises en scène permanentes. Je préfère observer, anticiper et saisir les moments lorsqu'ils se produisent naturellement.";

const DEFAULT_INTRO_7 =
  "Cela ne signifie pas que je ne vous guiderai jamais. Pour les photos de couple ou les portraits de famille, je peux bien entendu vous accompagner afin d'obtenir de belles images. Mais je tiens surtout à ce que vous restiez vous-mêmes.";

const DEFAULT_INTRO_8 =
  "Pas besoin de savoir poser, de sourire à la demande ou de regarder constamment l'objectif. L'essentiel est de vivre votre mariage. Je m'occupe de conserver les souvenirs.";

const DEFAULT_JOURNEY_INTRO = ["Une journée de mariage passe à une vitesse incroyable. On prépare cet événement pendant des mois, parfois même des années, et pourtant, lorsque le jour arrive, tout semble défiler en quelques heures.","C'est pourquoi j'accorde une attention particulière à l'ensemble du reportage."];

const DEFAULT_JOURNEY_SECTIONS = [
  {
    "title": "Les préparatifs",
    "paragraphs": [
      "C'est souvent à ce moment que les premières émotions apparaissent. Les derniers ajustements de la robe, le costume du marié, les proches qui s'activent, les petits conseils de dernière minute et parfois quelques larmes difficiles à retenir.",
      "Ces instants racontent le début de votre journée et méritent de faire partie de votre histoire."
    ]
  },
  {
    "title": "La cérémonie",
    "paragraphs": [
      "Qu'elle soit civile, religieuse ou laïque, la cérémonie concentre une multitude d'émotions. Les regards échangés, les sourires, les discours, les alliances et bien sûr le fameux premier baiser.",
      "Je veille à immortaliser ces moments avec discrétion, sans perturber le déroulement de votre engagement."
    ]
  },
  {
    "title": "Le cocktail et les retrouvailles",
    "paragraphs": [
      "C'est le moment où les invités se retrouvent, où les discussions s'animent et où les sourires se multiplient. Les enfants jouent, les amis plaisantent et les familles profitent enfin de se retrouver.",
      "J'aime particulièrement ces moments spontanés, car ils donnent beaucoup de vie à un reportage de mariage."
    ]
  },
  {
    "title": "Les photos de couple et de groupe",
    "paragraphs": [
      "Il est toujours agréable de conserver quelques belles photos avec les personnes qui comptent le plus pour vous. Nous pouvons également prendre un petit moment à deux pour réaliser des portraits de couple dans un cadre qui vous plaît.",
      "L'idée est de garder un moment agréable, sans vous éloigner trop longtemps de vos invités."
    ]
  },
  {
    "title": "La soirée et la fête",
    "paragraphs": [
      "Et puis arrive le moment que j'apprécie particulièrement : la fiesta !",
      "Les invités se lâchent, les témoins prennent possession de la piste, les danses s'enchaînent et les situations improbables ne manquent pas. C'est aussi là que se créent certains des souvenirs les plus mémorables.",
      "Un bon reportage de mariage doit aussi savoir raconter cette ambiance."
    ]
  }
];
export default function Approche({
  titleLine1 = "Photographe de mariage en Gironde :",
  titleLine2 = "des photos naturelles et authentiques pour raconter votre histoire",
  intro1 = DEFAULT_INTRO_1,
  intro2 = DEFAULT_INTRO_2,
  intro3 = DEFAULT_INTRO_3,
  subtitle1 = DEFAULT_SUBTITLE_1,
  intro4 = DEFAULT_INTRO_4,
  intro5 = DEFAULT_INTRO_5,
  intro6 = DEFAULT_INTRO_6,
  intro7 = DEFAULT_INTRO_7,
  intro8 = DEFAULT_INTRO_8,
  intro9 = "",
  subtitle2 = "Des photos de mariage à Bordeaux pleines de vie et d'émotions",
  intro10 = "Bordeaux et la Gironde offrent un cadre exceptionnel pour célébrer un mariage. Entre les belles demeures de caractère, les propriétés viticoles, les paysages du vignoble bordelais, les lieux de réception au bord de l'eau et les domaines entourés de nature, les possibilités sont nombreuses.",
  intro11 = "Réaliser des photos de mariage à Bordeaux, c'est aussi profiter de cette diversité pour créer des images qui vous ressemblent.",
  intro12 = "J'aime particulièrement travailler avec la lumière naturelle et profiter de l'environnement dans lequel vous avez choisi de vous marier. Un jardin, une terrasse, une allée arborée ou un paysage viticole peuvent devenir de magnifiques décors pour quelques photographies de couple.",
  intro13 = "Mais le plus important ne se trouve pas forcément dans le décor.",
  intro14 = "Ce sont vos expressions, votre complicité et les personnes qui vous entourent qui donnent toute leur valeur aux images. Une photographie réussie n'est pas uniquement une belle composition : c'est avant tout un souvenir qui vous touche lorsque vous le regardez.",
  intro15 = "Que votre mariage se déroule à Bordeaux, dans le Médoc, du côté de Saint-Émilion, sur le Bassin d'Arcachon ou ailleurs en Gironde, j'aime découvrir votre lieu de réception et imaginer avec vous comment en tirer le meilleur.",
  intro16 = "",
  subtitle3 = "Des préparatifs à la soirée : aucun moment ne mérite d'être oublié",
  subtitle4 = "Photographie et vidéo de mariage : deux regards complémentaires",
  journeyIntro = DEFAULT_JOURNEY_INTRO,
  journeySections = DEFAULT_JOURNEY_SECTIONS,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="approche" className={styles.section}>
      <div className={`wrap ${styles.wrap}`}>
        <h2 className={styles.title}>
          {titleLine1}
          <br />
          {titleLine2}
        </h2>

        <p>{intro1}</p>
        <p>{intro2}</p>
        <div
          className={`${styles.collapsible} ${expanded ? styles.expanded : ""}`}
        >
          <p>{intro3}</p>

          <h3 className={styles.subtitle}>{subtitle1}</h3>
        <p>{intro4}</p>
        <p>{intro5}</p>
        <p>{intro6}</p>
        <p>{intro7}</p>
        <p>{intro8}</p>
        {intro9 && <p>{intro9}</p>}

        <h3 className={styles.subtitle}>{subtitle2}</h3>
        <p>{intro10}</p>
        <p>{intro11}</p>
        <p>{intro12}</p>
        <p>{intro13}</p>
        <p>{intro14}</p>
        <p>{intro15}</p>
        {intro16 && <p>{intro16}</p>}

        <h3 className={styles.subtitle}>{subtitle3}</h3>
        {journeyIntro.map((p, i) => (
          <p key={`journey-intro-${i}`}>{p}</p>
        ))}

        {journeySections.map((section) => (
          <Fragment key={section.title}>
            <h4 className={styles.miniTitle}>{section.title}</h4>
            {section.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </Fragment>
        ))}

        <h3 className={styles.subtitle}>{subtitle4}</h3>
        <p>
          La photographie permet de figer un instant précis. Elle conserve un
          regard, une expression, un geste ou une émotion dans une image que
          vous pourrez retrouver des années plus tard.
        </p>
        <p>
          La vidéo apporte une autre dimension. Elle permet de retrouver les
          voix de vos proches, les discours, les rires, les mouvements et
          l'ambiance sonore de votre journée.
        </p>
        <p>
          Passionné de photographie et de cinéma depuis toujours, j'ai
          développé mon expérience dans ces deux univers pour proposer une
          approche complémentaire de l'image.
        </p>
        <p>
          Chez Tioto Films, la photographie et la vidéo peuvent ainsi
          s'associer pour raconter votre mariage de différentes manières.
        </p>
        <p>
          L'objectif n'est pas de multiplier les prestations, mais de vous
          permettre de conserver des souvenirs vivants et fidèles à ce que
          vous avez réellement vécu.
        </p>
        <p>
          Chaque couple a ses envies et ses priorités. Nous pouvons donc
          échanger ensemble afin de construire une prestation adaptée à votre
          mariage.
        </p>

        <h3 className={styles.subtitle}>
          Pourquoi choisir Tioto pour votre mariage en Gironde&nbsp;?
        </h3>
        <p>
          Derrière Tioto Films, il y a Thomas. Passionné par l'image depuis
          toujours et originaire de la région bordelaise, j'ai consacré
          plusieurs années à la photographie professionnelle avant de
          développer mon activité de vidéaste de mariage.
        </p>
        <p>
          Ce parcours m'a permis de construire une approche qui me
          ressemble&nbsp;: humaine, spontanée et sans artifices inutiles.
        </p>
        <p>
          Je suis convaincu qu'un bon photographe de mariage doit avant tout
          savoir se faire oublier lorsque c'est nécessaire, tout en étant
          présent au bon moment.
        </p>
        <p>
          J'aime discuter avec les mariés, rencontrer leurs proches et créer
          une relation de confiance avant le grand jour. Plus nous avons
          appris à nous connaître, plus il est facile de travailler ensemble
          dans une ambiance détendue.
        </p>
        <p>
          Mon objectif est simple&nbsp;: que vous puissiez profiter de votre
          mariage sans vous soucier des photographies, tout en ayant la
          certitude que les moments importants seront immortalisés.
        </p>
        <p>
          Et si vous aimez les ambiances conviviales, les émotions sincères
          et les soirées qui ne manquent pas d'énergie, nous devrions bien
          nous entendre&nbsp;!
        </p>

        <h3 className={styles.subtitle}>
          Votre photographe de mariage à Bordeaux et dans toute la Gironde
        </h3>
        <p>
          Vous organisez votre mariage à Bordeaux ou dans un autre secteur de
          la Gironde&nbsp;? Je serais ravi de découvrir votre projet et d'en
          discuter avec vous.
        </p>
        <p>
          Que vous prépariez une grande réception dans un domaine, un mariage
          champêtre au milieu des vignes ou une célébration plus intimiste,
          chaque histoire mérite un reportage qui lui ressemble.
        </p>
        <p>
          Nous pourrons échanger sur votre date, votre lieu de réception, le
          déroulement de votre journée et vos attentes en matière de
          photographie et de vidéo.
        </p>
        <p>
          Vous n'avez pas encore défini tous les détails&nbsp;? Aucun
          problème. Il n'est pas nécessaire d'avoir tout organisé pour
          commencer à discuter de votre projet.
        </p>

        <p className={styles.closing}>
          Vous recherchez un photographe de mariage en Gironde et souhaitez
          des photos naturelles, spontanées et pleines d'émotions&nbsp;?
        </p>
        <p className={styles.closing}>
          Contactez-moi pour me raconter votre histoire et parlons ensemble
          de votre futur mariage&nbsp;!
        </p>

          {!expanded && <div className={styles.fade} aria-hidden="true" />}
        </div>

        <button
          type="button"
          className={styles.readMoreBtn}
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
        >
          {expanded ? "Réduire" : "Lire la suite"}
        </button>
      </div>
    </section>
  );
}

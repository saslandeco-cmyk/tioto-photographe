"use client";

import { useState } from "react";
import styles from "./Approche.module.css";

export default function Approche() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="approche" className={styles.section}>
      <div className={`wrap ${styles.wrap}`}>
        <h2 className={styles.title}>
          Photographe de mariage en Gironde&nbsp;:
          <br />
          des photos naturelles et authentiques pour raconter votre histoire
        </h2>

        <p>
          Il y a des journées que l'on aimerait pouvoir revivre encore et
          encore. Un regard échangé pendant la cérémonie, les larmes de joie
          d'un parent, les éclats de rire des témoins, une étreinte
          inattendue ou encore cette ambiance incroyable qui s'installe
          lorsque la soirée commence… Un mariage est fait de centaines de
          petits instants qui, mis bout à bout, racontent une grande
          histoire&nbsp;: la vôtre.
        </p>
        <p>
          C'est justement ce que j'aime dans mon métier de photographe de
          mariage. Bien au-delà de réaliser de belles images, mon envie est
          de vous permettre de retrouver, à travers chaque photographie, les
          émotions et l'atmosphère de cette journée si particulière.
        </p>
        <div
          className={`${styles.collapsible} ${expanded ? styles.expanded : ""}`}
        >
          <p>
            Si vous recherchez un photographe de mariage en Gironde ou un
            professionnel pour réaliser vos photos de mariage à Bordeaux, je
            vous invite à découvrir mon approche&nbsp;: un reportage vivant,
            spontané et authentique, où les émotions ont toujours leur place.
          </p>

          <h3 className={styles.subtitle}>
          Photographe de mariage en Gironde&nbsp;: raconter votre journée
          sans la dénaturer
        </h3>
        <p>
          Chaque mariage est différent. Certains couples organisent une
          grande réception dans un domaine viticole, d'autres préfèrent une
          cérémonie intimiste entourés de leurs proches. Il y a les mariages
          élégants, les ambiances champêtres, les journées décontractées et
          les soirées qui se terminent au petit matin.
        </p>
        <p>
          Mais quelle que soit votre façon de célébrer votre union, une chose
          reste essentielle&nbsp;: profiter pleinement de votre journée.
        </p>
        <p>
          Mon approche photographique repose sur cette idée. Je privilégie le
          reportage plutôt que les mises en scène permanentes. Je préfère
          observer, anticiper et saisir les moments lorsqu'ils se produisent
          naturellement.
        </p>
        <p>
          Cela ne signifie pas que je ne vous guiderai jamais. Pour les
          photos de couple ou les portraits de famille, je peux bien entendu
          vous accompagner afin d'obtenir de belles images. Mais je tiens
          surtout à ce que vous restiez vous-mêmes.
        </p>
        <p>
          Pas besoin de savoir poser, de sourire à la demande ou de regarder
          constamment l'objectif. L'essentiel est de vivre votre mariage. Je
          m'occupe de conserver les souvenirs.
        </p>

        <h3 className={styles.subtitle}>
          Des photos de mariage à Bordeaux pleines de vie et d'émotions
        </h3>
        <p>
          Bordeaux et la Gironde offrent un cadre exceptionnel pour célébrer
          un mariage. Entre les belles demeures de caractère, les propriétés
          viticoles, les paysages du vignoble bordelais, les lieux de
          réception au bord de l'eau et les domaines entourés de nature, les
          possibilités sont nombreuses.
        </p>
        <p>
          Réaliser des photos de mariage à Bordeaux, c'est aussi profiter de
          cette diversité pour créer des images qui vous ressemblent.
        </p>
        <p>
          J'aime particulièrement travailler avec la lumière naturelle et
          profiter de l'environnement dans lequel vous avez choisi de vous
          marier. Un jardin, une terrasse, une allée arborée ou un paysage
          viticole peuvent devenir de magnifiques décors pour quelques
          photographies de couple.
        </p>
        <p>Mais le plus important ne se trouve pas forcément dans le décor.</p>
        <p>
          Ce sont vos expressions, votre complicité et les personnes qui vous
          entourent qui donnent toute leur valeur aux images. Une
          photographie réussie n'est pas uniquement une belle composition :
          c'est avant tout un souvenir qui vous touche lorsque vous le
          regardez.
        </p>
        <p>
          Que votre mariage se déroule à Bordeaux, dans le Médoc, du côté de
          Saint-Émilion, sur le Bassin d'Arcachon ou ailleurs en Gironde,
          j'aime découvrir votre lieu de réception et imaginer avec vous
          comment en tirer le meilleur.
        </p>

        <h3 className={styles.subtitle}>
          Photographe de mariage dans les Landes
        </h3>
        <p>
          Pinède, lacs et plages sauvages&nbsp;: les Landes offrent un décor
          très différent de la Gironde, et tout aussi photogénique. Entre
          Hossegor, Mimizan et Seignosse, j'aime particulièrement les
          mariages qui se terminent pieds nus dans le sable, à l'heure où la
          lumière rase l'océan.
        </p>
        <p>
          Que votre cérémonie se déroule dans une maison landaise au milieu
          de la forêt, sur une plage ou dans une salle plus classique, mon
          approche reste la même&nbsp;: capter l'instant tel qu'il se
          présente, sans artifice. Le déplacement est inclus pour tout
          mariage photographié dans les Landes.
        </p>

        <h3 className={styles.subtitle}>
          Photographe de mariage au Pays Basque
        </h3>
        <p>
          Corniche, océan, montagne et villages à colombages&nbsp;: le Pays
          Basque permet de photographier la mer et les sommets le même
          jour. Biarritz, Saint-Jean-de-Luz, Espelette&nbsp;: chaque lieu a
          sa propre lumière et sa propre ambiance, et c'est ce qui rend
          chaque reportage différent.
        </p>
        <p>
          Je m'adapte aussi aux traditions et à l'énergie propres aux
          mariages basques &mdash; du faste de la cérémonie à la fête qui
          suit. Comme pour la Gironde et les Landes, le déplacement est
          inclus pour tout mariage photographié au Pays Basque.
        </p>

        <h3 className={styles.subtitle}>
          Des préparatifs à la soirée&nbsp;: aucun moment ne mérite d'être
          oublié
        </h3>
        <p>
          Une journée de mariage passe à une vitesse incroyable. On prépare
          cet événement pendant des mois, parfois même des années, et
          pourtant, lorsque le jour arrive, tout semble défiler en quelques
          heures.
        </p>
        <p>C'est pourquoi j'accorde une attention particulière à l'ensemble du reportage.</p>

        <h4 className={styles.miniTitle}>Les préparatifs</h4>
        <p>
          C'est souvent à ce moment que les premières émotions apparaissent.
          Les derniers ajustements de la robe, le costume du marié, les
          proches qui s'activent, les petits conseils de dernière minute et
          parfois quelques larmes difficiles à retenir.
        </p>
        <p>Ces instants racontent le début de votre journée et méritent de faire partie de votre histoire.</p>

        <h4 className={styles.miniTitle}>La cérémonie</h4>
        <p>
          Qu'elle soit civile, religieuse ou laïque, la cérémonie concentre
          une multitude d'émotions. Les regards échangés, les sourires, les
          discours, les alliances et bien sûr le fameux premier baiser.
        </p>
        <p>Je veille à immortaliser ces moments avec discrétion, sans perturber le déroulement de votre engagement.</p>

        <h4 className={styles.miniTitle}>Le cocktail et les retrouvailles</h4>
        <p>
          C'est le moment où les invités se retrouvent, où les discussions
          s'animent et où les sourires se multiplient. Les enfants jouent,
          les amis plaisantent et les familles profitent enfin de se
          retrouver.
        </p>
        <p>J'aime particulièrement ces moments spontanés, car ils donnent beaucoup de vie à un reportage de mariage.</p>

        <h4 className={styles.miniTitle}>Les photos de couple et de groupe</h4>
        <p>
          Il est toujours agréable de conserver quelques belles photos avec
          les personnes qui comptent le plus pour vous. Nous pouvons
          également prendre un petit moment à deux pour réaliser des
          portraits de couple dans un cadre qui vous plaît.
        </p>
        <p>L'idée est de garder un moment agréable, sans vous éloigner trop longtemps de vos invités.</p>

        <h4 className={styles.miniTitle}>La soirée et la fête</h4>
        <p>Et puis arrive le moment que j'apprécie particulièrement&nbsp;: la fiesta&nbsp;!</p>
        <p>
          Les invités se lâchent, les témoins prennent possession de la
          piste, les danses s'enchaînent et les situations improbables ne
          manquent pas. C'est aussi là que se créent certains des souvenirs
          les plus mémorables.
        </p>
        <p>Un bon reportage de mariage doit aussi savoir raconter cette ambiance.</p>

        <h3 className={styles.subtitle}>
          Photographie et vidéo de mariage&nbsp;: deux regards complémentaires
        </h3>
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

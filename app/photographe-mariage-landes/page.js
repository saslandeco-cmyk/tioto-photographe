import Link from "next/link";
import Hero from "../components/Hero";
import Vision from "../components/Vision";
import Match from "../components/Match";
import WhyPhotographer from "../components/WhyPhotographer";
import PhotoBanner from "../components/PhotoBanner";
import Faq from "../components/Faq";
import Tioto from "../components/Tioto";
import Pricing from "../components/Pricing";
import Approche from "../components/Approche";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const SITE_URL = "https://tioto-photographe-mariage.fr";
const PAGE_PATH = "/photographe-mariage-landes";
const TITLE = "Photographe mariage Landes | Tioto Films";
const DESCRIPTION =
  "Photographe de mariage dans les Landes, Tioto Films réalise des reportages photo naturels et spontanés à Dax, Hossegor, Mont-de-Marsan et sur la côte landaise.";
const OG_IMAGE = "/images/photographe-mariage-bordeaux.webp";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PAGE_PATH}`,
    siteName: "Tioto Films",
    locale: "fr_FR",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1600, height: 1066 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PAGE_PATH}/#service-photographie-mariage-landes`,
  name: "Photographie de mariage dans les Landes",
  serviceType: "Photographie de mariage",
  description:
    "Reportage photographique de mariage dans les Landes : préparatifs, cérémonie, photos de couple, portraits de famille, cocktail et soirée. Une approche naturelle et spontanée pour immortaliser les émotions et les moments importants de votre journée.",
  url: `${SITE_URL}${PAGE_PATH}`,
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [{ "@type": "AdministrativeArea", name: "Landes" }],
};

export default function PhotographeMariageLandes() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      <main>
        <Hero
          line2="dans les Landes"
          imageAlt="Un couple de mariés se tient la main et se regarde devant un mur enduit, dans les Landes"
        />
        <Vision
          p1={"C'est l'alliance de deux personnes, l'engagement d'une vie partagée, et par-dessus tout, une vague de bonheur à célébrer avec les gens qui vous entourent."}
          p2={"C'est la raison pour laquelle mon approche, « Fiesta Del Amore », s'articule autour de deux piliers : les émotions authentiques, les larmes de joie et les regards qui scellent une promesse. Mais c'est également la célébration, le lâcher-prise, les éclats de rire entre proches, les pas de danse effrénés. C'est cette alchimie qui donne toute sa magie à votre journée."}
          p3Before={"Mon ambition est de vous laisser un "}
          p3After={" qui ne se limite pas à illustrer votre histoire, mais qui vous permette de la revivre pleinement ! Du « oui » prononcé avec émotion jusqu'au dernier pas de danse. Attendez-vous à rire, à être émus, et à retrouver toute l'harmonie entre votre amour et la fête que vous aurez imaginée."}
        />
        <Match />
        <WhyPhotographer
          titleLine1={"Pourquoi faire appel"}
          titleLine2={"à un"}
          titleLine3={"photographe ?"}
          p1Before={"Votre mariage restera l'un des jours les plus marquants de votre vie, mais le temps passe si vite. Une fois la fête terminée, qu'en restera-t-il ? "}
          p1Highlight={"les souvenirs finissent par s'effacer, mais les photographies, elles, demeurent !"}
          p2={"C'est précisément mon rôle. Faire appel à un photographe de confiance, c'est avoir la certitude de pouvoir revivre chaque fou rire, chaque larme d'émotion et chaque regard complice, avec la même force qu'au moment où ils ont eu lieu."}
          p3={"Mon travail consiste à saisir la spontanéité et l'intensité de votre histoire d'amour, sans que vous ayez à vous en préoccuper. Ensemble, construisons le premier souvenir précieux de votre vie à deux !"}
          quoteLine1={"Un photographe de mariage, c'est"}
          quoteLine2={"bien plus qu'un simple déclic !"}
        />
        <PhotoBanner caption="" />
        <Faq title={"Questions fréquentes ?!"} faqs={[{"q":"Comment réserver sa date ?","a":"Par mail, sur Instagram, via le formulaire du site ou par téléphone."},{"q":"Comment se passe la prestation le jour J ?","a":"On échange au préalable sur le déroulé de votre journée et vos souhaits, puis je visite les lieux en amont. Le jour J, je reste mobile et discret, du premier regard jusqu'aux derniers pas de danse, sans jamais casser le rythme de la fête."},{"q":"Combien de photos sont livrées ?","a":"Entre 400 et 600 clichés retouchés pour une journée complète, remis dans une galerie en ligne privée, téléchargeable et à partager avec vos proches."},{"q":"Quels sont les délais de livraison ?","a":"Un aperçu de 30 photos coup de cœur est livré sous 15 jours, puis la galerie complète suit sous 6 à 8 semaines."},{"q":"Vous déplacez-vous dans toutes les Landes ?","a":"Oui, avec grand plaisir, de Dax à Hossegor en passant par Mont-de-Marsan. Les frais de déplacement dépendent de la distance et apparaissent clairement dans votre devis."},{"q":"Et en cas d'imprévu de votre part ?","a":"Je collabore avec un réseau de photographes de confiance capables de prendre le relais en cas d'empêchement, pour que votre jour J soit couvert en toutes circonstances."}]} />
        <Tioto
          leftP1={"Moi c'est Thomas, papa de la petite Nina, née en 2021."}
          leftP2={"Sa naissance, un peu compliquée, m'a poussé à recentrer mes priorités autour de ma famille."}
          leftP3={"C'est ce qui m'a conduit à faire de mon métier de photographe et vidéaste une activité à temps plein, pour mieux concilier vie professionnelle et vie de famille."}
          leftP4={"Depuis 2022, nous vivons au Pays Basque, un choix qui nous permet, à ma femme et moi, d'élever notre fille dans une région que nous aimons profondément."}
          rightP1={"Avec mon humour « de papa », comme dit ma femme, je saurai vous mettre à l'aise aussi bien pendant les préparatifs que lors de la séance en couple."}
          rightP2={"Votre histoire et votre amour sont au cœur de mon travail."}
          rightP3={"Je privilégie la spontanéité et l'authenticité, tout en restant présent pour vous accompagner si besoin."}
        />
        <Pricing
          title={"Combien coûte un photographe de mariage ?"}
          p1={"Pour commencer, chaque image est le fruit d'un parcours. Je me suis formé au Canada, puis j'ai complété ce socle par de nombreuses formations spécialisées dans la photographie de mariage. C'est ce travail personnel, associé à ma sensibilité propre, qui donne sa qualité au résultat final."}
          p2={"Vient ensuite la question du matériel : boîtiers professionnels, optiques, flashs, solutions de sauvegarde sécurisées. Cet équipement représente un investissement de plusieurs milliers d'euros, renouvelé régulièrement pour vous garantir la meilleure qualité possible."}
          p3={"Enfin, le travail ne s'arrête pas à la fin de votre journée. Un mariage, c'est en moyenne 12 à 14 heures de présence, suivies de nombreuses heures de post-production : tri, retouche et livraison soignée de chaque cliché. Le tarif d'un photographe professionnel ne reflète donc pas seulement sa présence, mais une véritable expertise, une vraie passion et un engagement total pour raconter votre histoire."}
        />
        <Approche
          titleLine1={"Photographe de mariage dans les Landes :"}
          titleLine2="des souvenirs authentiques pour revivre chaque émotion"
          intro1={"Il y a des journées qui restent gravées dans une vie. Un sourire échangé au moment de se dire oui, une larme discrète pendant les vœux, les embrassades des proches, les rires autour d'un verre ou encore cette énergie communicative qui envahit la piste de danse en fin de soirée… Un mariage est une succession d'instants précieux qui forment ensemble le récit d'une journée unique : la vôtre."}
          intro2={"C'est cette richesse humaine qui me passionne dans mon métier de photographe de mariage. Mon rôle ne consiste pas simplement à produire de jolies images, mais à raconter votre histoire avec sincérité, en conservant les petits détails, les émotions et tous ces moments que vous n'aurez peut-être même pas remarqués sur le moment."}
          intro3={"Si vous recherchez un photographe de mariage dans les Landes, je vous propose une approche naturelle et spontanée de la photographie. Mon objectif est de réaliser un reportage qui vous ressemble, sans artifices inutiles, pour vous permettre de retrouver intacte l'atmosphère de votre mariage lorsque vous regarderez vos photos."}
          subtitle1={"Photographe de mariage dans les Landes : privilégier les instants vrais et les émotions spontanées"}
          intro4={"Il n'existe pas deux mariages identiques. Certains couples choisissent une réception dans une belle propriété landaise, d'autres préfèrent une célébration en pleine nature, une ambiance bohème ou une journée plus intimiste avec leur famille et leurs amis."}
          intro5={"Les Landes offrent justement une grande diversité de possibilités pour organiser une belle journée de mariage. Mais au-delà du lieu, de la décoration ou du nombre d'invités, ce qui rend chaque célébration particulière, ce sont avant tout les personnes qui la composent."}
          intro6={"C'est pourquoi je privilégie une photographie de reportage, dans laquelle les événements se déroulent naturellement. J'observe, je me déplace discrètement et je reste attentif à ce qui se passe autour de moi pour capturer les émotions au bon moment."}
          intro7={"Bien sûr, je peux vous accompagner lorsque cela est nécessaire. Pour réaliser quelques portraits de couple ou organiser les photos avec vos proches, je saurai vous guider afin que tout se passe simplement."}
          intro8={"En revanche, je ne souhaite pas transformer votre mariage en une longue séance photo. Vous n'avez pas besoin de connaître les bonnes poses ni de jouer un rôle devant l'objectif."}
          intro9={"Restez simplement vous-mêmes, profitez de vos invités et vivez pleinement cette journée. Je suis là pour en conserver les plus beaux souvenirs."}
          subtitle2="Des photos de mariage dans les Landes entre nature, authenticité et élégance"
          intro10={"Les Landes possèdent une identité particulière qui se prête merveilleusement à la photographie de mariage. Entre les grandes forêts de pins, les paysages vallonnés de la Chalosse, les villages de caractère, les domaines de réception et les horizons du littoral atlantique, le département propose une multitude de décors."}
          intro11={"Réaliser des photos de mariage dans les Landes, c'est avoir la possibilité de jouer avec des ambiances très différentes, tout en profitant d'un environnement naturel exceptionnel."}
          intro12={"J'apprécie particulièrement les mariages organisés dans des lieux qui possèdent une véritable personnalité. Une ancienne bâtisse rénovée, un domaine entouré de verdure, une terrasse ouverte sur la campagne ou un espace de réception au milieu des pins peuvent offrir de magnifiques possibilités photographiques."}
          intro13={"La lumière naturelle occupe également une place importante dans mon travail. Elle permet de créer des images douces, lumineuses et vivantes, tout en conservant l'atmosphère réelle de votre journée."}
          intro14={"Je peux ainsi vous accompagner pour votre mariage à Dax, Mont-de-Marsan, Saint-Paul-lès-Dax, Hossegor, Capbreton, Biscarrosse, Mimizan ou encore dans les villages de l'intérieur des Landes."}
          intro15="Mais finalement, le plus beau décor reste celui que vous créez ensemble."
          intro16={"Vos regards, les gestes tendres, les sourires échangés avec vos proches et les émotions partagées donnent toute leur force aux photographies. Ce sont ces détails qui feront que vos images auront une valeur particulière, bien au-delà de leur simple esthétique."}
          intro16b={[
            "Je me déplace également au-delà des Landes : retrouvez mon travail de ",
            <Link href="/photographe-mariage-pays-basque" key="pays-basque">photographe mariage Pays Basque</Link>,
            " ou de ",
            <Link href="/" key="home">photographe mariage Bordeaux et Gironde</Link>,
            ".",
          ]}
          subtitle3="Des préparatifs jusqu'au dernier morceau de musique : raconter votre mariage dans son intégralité"
          journeyIntro={["On imagine souvent son mariage pendant de longs mois. On choisit le lieu, on prépare la décoration, on organise les différents moments et on pense aux moindres détails. Pourtant, lorsque le grand jour arrive, le temps semble soudainement s'accélérer.","Les heures passent, les invités profitent de la fête et certains instants s'envolent presque sans que l'on s'en aperçoive.","C'est pour cette raison qu'un reportage photographique doit raconter bien davantage que la cérémonie ou les traditionnelles photos de couple. Chaque étape participe à l'histoire de votre mariage."]}
          journeySections={[{"title":"Les préparatifs des mariés","paragraphs":["Les préparatifs sont souvent remplis de petits moments riches en émotions. La découverte de la tenue, les derniers gestes de maquillage, les proches qui viennent apporter leur aide, les encouragements et l'excitation qui monte progressivement.","Il y a parfois des moments de complicité, quelques éclats de rire et même une petite montée de stress avant le départ.","J'aime photographier cette atmosphère particulière, car elle permet de raconter les premières heures de votre mariage et de conserver des souvenirs de ceux qui vous ont accompagnés avant la cérémonie."]},{"title":"La cérémonie et l'échange des vœux","paragraphs":["Civile, religieuse ou laïque, la cérémonie représente évidemment l'un des temps forts de votre journée.","C'est le moment où tout devient concret : les regards se croisent, les mots prennent leur importance, les alliances sont échangées et les émotions deviennent parfois difficiles à contenir.","Je veille à rester discret afin de photographier ces instants sans détourner l'attention de votre engagement. Un sourire, une main qui tremble ou une larme sur le visage d'un proche peuvent parfois raconter beaucoup plus qu'une photographie posée."]},{"title":"Le vin d'honneur et les moments de convivialité","paragraphs":["Après la cérémonie, l'ambiance change progressivement. Les invités se félicitent, les familles se retrouvent et les conversations s'installent autour du vin d'honneur.","C'est une période particulièrement intéressante pour réaliser des photographies naturelles. Les groupes se forment spontanément, les amis plaisantent et les enfants profitent de leur liberté.","J'aime me mêler discrètement à cette ambiance pour photographier les échanges sans interrompre les discussions. Ce sont souvent ces images prises sur le vif qui permettent de retrouver toute la convivialité d'un mariage."]},{"title":"Les portraits des mariés et les photos de famille","paragraphs":["Même si je privilégie les photographies spontanées, il est important de prendre quelques instants pour réaliser de beaux portraits de vous deux et conserver des souvenirs avec les personnes qui vous sont chères.","Nous pouvons profiter d'un endroit agréable à proximité de votre lieu de réception, d'un joli paysage ou simplement d'une belle lumière pour réaliser ces images.","Je vous accompagne avec quelques indications simples, sans imposer de poses compliquées. L'objectif est de profiter de ce petit moment ensemble, tout en obtenant des photographies naturelles et élégantes."]},{"title":"La soirée et les festivités","paragraphs":["Lorsque la soirée commence, une nouvelle histoire se dessine. Les discours se succèdent, les surprises des témoins arrivent et l'ambiance monte progressivement jusqu'à l'ouverture du bal.","Puis vient le moment de faire la fête !","Les invités investissent la piste de danse, les générations se mélangent et les situations amusantes ne manquent généralement pas. C'est une période où l'énergie et les émotions sont particulièrement présentes.","J'aime photographier cette ambiance vivante, avec ses moments inattendus, ses expressions amusées et ses instants de folie. Parce qu'un reportage de mariage doit aussi savoir raconter la fête et toute la joie qui l'accompagne."]}]}
          subtitle4="Photographe et vidéaste de mariage : associer les images fixes et les souvenirs en mouvement"
          intro17="Une photographie possède cette capacité particulière de suspendre le temps. Elle conserve une expression, un geste ou un regard et permet de retrouver instantanément une émotion vécue plusieurs années auparavant."
          intro18="La vidéo propose une expérience différente et complémentaire. Elle permet de retrouver les voix de vos proches, les discours, les mouvements, les musiques et l'ambiance générale de votre célébration."
          intro19="Passionné depuis toujours par la photographie et le cinéma, j'ai progressivement développé mon expérience dans ces deux domaines afin de proposer une approche globale de l'image."
          intro20="Avec Tioto Films, je peux ainsi vous accompagner dans la réalisation de vos photographies et de votre film de mariage."
          intro21="Ces deux disciplines se complètent naturellement pour conserver une trace plus complète de votre journée. Les photos racontent les instants décisifs tandis que la vidéo restitue le mouvement et l'ambiance qui les entourent."
          intro22="Chaque mariage étant différent, nous pouvons prendre le temps de discuter de vos envies et de vos priorités afin de définir ensemble la formule qui correspond le mieux à votre projet."
          subtitle5="Pourquoi choisir Tioto Films pour votre mariage dans les Landes ?"
          intro23="Derrière Tioto Films, il y a Thomas, un passionné d'image qui aime avant tout raconter les histoires humaines à travers la photographie et la vidéo."
          intro24="Après plusieurs années consacrées à la photographie professionnelle, j'ai développé mon activité de vidéaste de mariage avec la même envie : créer des souvenirs sincères, vivants et fidèles aux personnes que je rencontre."
          intro25="Mon approche repose sur la simplicité, l'écoute et la spontanéité. Je pense qu'un photographe de mariage doit savoir trouver le bon équilibre entre discrétion et présence. Il faut être suffisamment attentif pour ne manquer aucun moment important, sans pour autant devenir le centre de l'attention."
          intro26="J'accorde également beaucoup d'importance aux échanges avant le mariage. Faire connaissance, comprendre vos attentes et découvrir votre manière de voir cette journée permet d'établir une relation de confiance."
          intro27="Le jour venu, vous pourrez ainsi profiter de votre célébration avec davantage de sérénité, sans avoir à vous demander constamment si les photographies sont en train d'être réalisées."
          intro28="Mon ambition est de vous remettre un reportage qui vous ressemble, avec des images que vous aurez plaisir à partager, à imprimer et à retrouver au fil des années."
          intro29="Et si vous aimez les ambiances chaleureuses, les moments sincères et les célébrations où la bonne humeur est au rendez-vous, nous avons certainement quelques points communs !"
          subtitle6="Votre photographe de mariage dans les Landes : parlons de votre projet"
          intro30="Vous préparez votre mariage dans les Landes et recherchez un photographe capable de raconter votre journée avec naturel et authenticité ? Je serais heureux de découvrir votre projet et d'en apprendre davantage sur votre histoire."
          intro31="Que vous organisiez une réception dans un domaine près de Dax, une célébration champêtre en Chalosse, un mariage sur la côte landaise ou une fête entourée de vos proches dans un petit village, votre journée mérite un reportage photographique pensé à votre image."
          intro32="Nous pourrons discuter de votre date, de votre lieu de réception, du déroulement de votre mariage et de vos attentes concernant les photographies et la vidéo."
          intro33="Vous êtes encore au début de vos préparatifs et certains éléments ne sont pas définitivement arrêtés ? Ce n'est absolument pas un problème. Nous pouvons tout à fait commencer par échanger autour de vos premières idées."
          closing1="Vous recherchez un photographe de mariage dans les Landes pour immortaliser votre union avec des images lumineuses, naturelles et chargées d'émotions ?"
          closing2="Contactez Tioto Films pour me parler de votre mariage. Je serai ravi de faire votre connaissance et de vous accompagner dans cette belle aventure !"
        />
        <Contact intro="Parlez-moi de votre mariage dans les Landes — date, lieu, ambiance souhaitée — je vous réponds sous 48h avec mes disponibilités et un devis personnalisé." />
      </main>
      <Footer />
    </>
  );
}

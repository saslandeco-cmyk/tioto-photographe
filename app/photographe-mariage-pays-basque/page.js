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
const PAGE_PATH = "/photographe-mariage-pays-basque";
const TITLE = "Photographe mariage Pays Basque | Tioto Films";
const DESCRIPTION =
  "Photographe de mariage au Pays Basque, Tioto Films réalise des reportages photo naturels et spontanés à Biarritz, Saint-Jean-de-Luz et sur toute la côte basque.";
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
  name: "Photographie et vidéo de mariage au Pays Basque",
  serviceType: "Photographie et vidéo de mariage",
  description:
    "Reportage photo et vidéo de mariage, des préparatifs à la soirée, au Pays Basque.",
  areaServed: { "@type": "AdministrativeArea", name: "Pays Basque" },
  provider: { "@id": `${SITE_URL}/#organization` },
};

export default function PhotographeMariagePaysBasque() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      <main>
        <Hero
          line2="au Pays Basque"
          imageAlt="Un couple de mariés se tient la main et se regarde devant un mur enduit, au Pays Basque"
        />
        <Vision
          cardBottom="2%"
          p1={"C'est la rencontre de deux êtres, le début d'une nouvelle aventure à partager, mais également une journée remplie de bonheur, de complicité et de festivités entourés de vos proches."}
          p2={"C'est autour de cette belle dualité que s'articule ma vision, « Fiesta Del Amore » : capturer toute l'intensité de vos sentiments, les émotions sincères, les larmes de joie et ces petits instants de tendresse qui rendent votre histoire si particulière. Mais aussi immortaliser l'énergie de la fête, les éclats de rire, la spontanéité des retrouvailles entre amis et les danses jusqu'au bout de la nuit."}
          p3Before={"Mon ambition est de créer un "}
          p3After={" bien plus qu'un simple récit en images : un véritable voyage dans le temps qui vous permettra de ressentir à nouveau chaque instant de cette journée exceptionnelle ! De l'émotion intense de votre engagement aux derniers instants de fête sur la piste de danse. Préparez-vous à sourire, à verser quelques larmes et à retrouver toute la magie de cette journée, où votre histoire d'amour rencontre la joie de ceux qui la célèbrent à vos côtés."}
        />
        <Match />
        <WhyPhotographer
          p1Before="Votre mariage est un moment exceptionnel, rempli d'émotions, qui passera à une vitesse folle. Une fois cette belle journée terminée, que restera-t-il ? "
          p1Highlight="Les instants s'effacent peu à peu, mais vos photographies traversent le temps et préservent ces précieux souvenirs !"
          p2="C'est ici que mon travail prend tout son sens. Faire appel à un photographe, c'est choisir de pouvoir revivre chaque sourire, chaque émotion, chaque regard tendre et chaque instant de complicité avec la même intensité."
          p3="Mon objectif est d'immortaliser la beauté de votre histoire et la sincérité de vos émotions, tout en vous laissant profiter pleinement de votre journée. Ensemble, faisons de vos photos le premier grand trésor de votre vie à deux !"
          titleLine1="Pourquoi choisir"
          titleLine2="un"
          titleLine3="photographe ?"
          quoteLine1="Un mariage se raconte"
          quoteLine2="bien au-delà d'un clic !"
        />
        <PhotoBanner caption="" />
        <Faq faqs={[{"q":"Comment réserver sa date ?","a":"Par mail, message Instagram, formulaire du site ou par téléphone, selon ce qui vous arrange le plus."},{"q":"Comment se déroule la journée avec vous ?","a":"Nous échangeons en amont sur le déroulé et vos envies, puis je repère les lieux avant le jour J. Le jour même, je reste discret et mobile, des préparatifs jusqu'aux derniers pas de danse, sans jamais ralentir la fête."},{"q":"Combien de photos seront livrées ?","a":"Comptez entre 400 et 600 photos retouchées pour une journée complète, livrées dans une galerie privée en ligne, téléchargeable et facile à partager avec vos proches."},{"q":"Sous combien de temps recevons-nous nos photos ?","a":"Une sélection de 30 photos coup de cœur arrive sous 15 jours, puis la galerie complète est livrée sous 6 à 8 semaines."},{"q":"Vous déplacez-vous sur tout le Pays Basque ?","a":"Avec grand plaisir, de Bayonne à Hendaye en passant par Biarritz, Anglet ou Saint-Jean-de-Luz. Le coût du déplacement dépend simplement de la distance et figure clairement dans votre devis."},{"q":"Que se passe-t-il si vous êtes indisponible le jour J ?","a":"Je travaille avec un réseau de photographes de confiance capables de prendre le relais en cas d'imprévu, pour que votre mariage reste couvert quoi qu'il arrive."}]} />
        <Tioto
          leftP1={"Je m'appelle Thomas, papa de la petite Nina, née en 2021."}
          leftP2={"Son arrivée, pas simple, m'a fait recentrer l'essentiel autour de ma famille."}
          leftP3={"J'ai alors choisi de faire de mon métier de photographe-vidéaste une activité à part entière, pour mieux équilibrer vie pro et vie de famille."}
          leftP4={"Installés au Pays Basque depuis 2022, nous y avons trouvé un cadre de vie qui nous correspond, à ma femme et moi, pour élever notre fille."}
          rightP1={"Mon humour « de papa », selon ma femme, devrait vous mettre à l'aise pendant les préparatifs comme lors de la séance en couple."}
          rightP2={"Votre histoire et votre amour restent le cœur de mon travail."}
          rightP3={"Spontanéité et authenticité avant tout — tout en restant présent pour vous guider si vous en avez besoin."}
        />
        <Pricing
          title={"Pourquoi un photographe de mariage a-t-il un certain prix ?"}
          p1={"Derrière chaque photo, il y a un parcours. Formé initialement au Canada, j'ai ensuite multiplié les formations spécialisées en photographie de mariage. C'est cet apprentissage continu, associé à ma sensibilité personnelle, qui construit la qualité du résultat final."}
          p2={"Il y a aussi le matériel : boîtiers professionnels, optiques, flashs, sauvegardes sécurisées. Cet équipement coûte plusieurs milliers d'euros et doit être régulièrement renouvelé pour garantir un résultat irréprochable."}
          p3={"Enfin, une journée de mariage ne s'arrête pas au jour J : comptez 12 à 14 heures de présence en moyenne, puis de longues heures de post-production — tri, retouche, livraison soignée. Le tarif d'un photographe professionnel reflète donc bien plus qu'une présence : une expertise, une passion, et un engagement total pour raconter votre histoire."}
        />
        <Approche
          titleLine1={"Photographe de mariage au Pays Basque :"}
          titleLine2={"des photos sincères pour raconter votre histoire"}
          intro1={"Il y a des journées qu'on voudrait pouvoir revivre indéfiniment. Un regard pendant l'échange des vœux, les larmes discrètes d'un proche, les rires des témoins, une étreinte volée ou cette énergie si particulière qui monte dès les premières notes de musique… Un mariage, c'est une multitude de petits instants qui, mis bout à bout, racontent une seule et même histoire : la vôtre."}
          intro2={"C'est exactement ce qui me passionne dans ce métier. Au-delà de simplement produire de belles images, mon rôle est de vous permettre de retrouver, à travers chaque photo, les émotions et l'ambiance unique de cette journée."}
          intro3={"Si vous cherchez un photographe de mariage au Pays Basque, laissez-moi vous présenter mon approche : un reportage vivant, spontané et sincère, où chaque émotion a sa place."}
          subtitle1={"Photographe de mariage au Pays Basque : capter l'essentiel sans rien forcer"}
          intro4={"Chaque mariage a sa propre identité. Certains couples organisent une grande réception dans une propriété de caractère, d'autres préfèrent une cérémonie plus intime entre proches. Il y a les célébrations élégantes, les ambiances festives, les journées décontractées et les soirées qui se prolongent jusqu'au bout de la nuit."}
          intro5={"Quelle que soit la façon dont vous célébrez votre union, une chose compte avant tout : profiter pleinement de votre journée."}
          intro6={"C'est exactement le principe de mon approche. Je privilégie le reportage à la mise en scène. J'observe, j'anticipe, et je capture les instants au moment où ils se produisent naturellement."}
          intro7={"Cela ne veut pas dire que je ne vous guide jamais : pour les photos de couple ou les portraits de famille, je reste là pour vous accompagner. Mais l'essentiel est que vous restiez vous-mêmes."}
          intro8={"Pas besoin de savoir poser ni de sourire sur commande. L'important, c'est de vivre votre mariage pleinement — je me charge d'en garder la trace."}
          subtitle2={"Des photos de mariage au Pays Basque entre océan et montagne"}
          intro10={"Le Pays Basque offre un décor rare pour célébrer un mariage. Entre les plages de Biarritz, les ruelles typiques de Saint-Jean-de-Luz, les collines verdoyantes de l'arrière-pays et les villages à colombages, les possibilités sont multiples."}
          intro11={"Réaliser des photos de mariage au Pays Basque, c'est aussi profiter de cette diversité de paysages pour créer des images qui vous ressemblent vraiment."}
          intro12={"J'aime travailler avec la lumière naturelle et m'adapter au lieu que vous avez choisi. Une terrasse face à l'océan, une ruelle pavée ou un jardin basque peuvent devenir de superbes décors pour vos photos de couple."}
          intro13={"Mais au fond, le plus important n'est pas le décor."}
          intro14={"Ce sont vos expressions, votre complicité et les personnes qui vous entourent qui donnent toute sa valeur à chaque image. Une belle photo n'est pas qu'une belle composition : c'est avant tout un souvenir qui vous touche quand vous le regardez."}
          intro15={"Que votre mariage ait lieu à Biarritz, Bayonne, Saint-Jean-de-Luz ou dans un village de l'intérieur des terres, j'aime découvrir votre lieu de réception et réfléchir avec vous à la meilleure façon d'en tirer parti."}
          intro16={[
            "Je me déplace également au-delà du Pays Basque : retrouvez mon travail de ",
            <Link href="/photographe-mariage-landes" key="landes">photographe mariage Landes</Link>,
            " ou de ",
            <Link href="/" key="home">photographe mariage Bordeaux et Gironde</Link>,
            ".",
          ]}
          subtitle3={"Des préparatifs à la dernière danse : rien ne doit être oublié"}
          journeyIntro={["Une journée de mariage file à une vitesse folle. On la prépare pendant des mois, parfois des années, et pourtant, le jour J, tout semble se dérouler en quelques heures seulement.","C'est pourquoi j'accorde une attention particulière à l'ensemble du reportage, du premier instant au dernier."]}
          journeySections={[{"title":"Les préparatifs","paragraphs":["C'est souvent là que les premières émotions apparaissent : les derniers réglages de la tenue, les proches qui s'activent autour de vous, les conseils de dernière minute et parfois une larme qu'on retient difficilement.","Ces instants-là posent les bases de votre journée et méritent pleinement leur place dans votre histoire."]},{"title":"La cérémonie","paragraphs":["Civile, religieuse ou laïque, la cérémonie concentre une multitude d'émotions : les regards échangés, les discours, les alliances, et bien sûr le premier baiser.","Je veille à immortaliser ces instants avec discrétion, sans jamais perturber le déroulement de votre engagement."]},{"title":"Le cocktail et les retrouvailles","paragraphs":["C'est le moment où les invités se retrouvent enfin, où les discussions s'animent et où les sourires se multiplient.","J'apprécie particulièrement ces instants spontanés : ils donnent toute sa vie à un reportage de mariage."]},{"title":"Les photos de couple et de groupe","paragraphs":["Il est toujours agréable de garder quelques belles photos avec les personnes qui comptent le plus pour vous, ainsi qu'un petit moment à deux pour des portraits de couple dans un cadre qui vous plaît.","L'idée reste simple : profiter de ce moment sans vous éloigner trop longtemps de vos invités."]},{"title":"La soirée et la fête","paragraphs":["Et puis vient le moment que j'aime particulièrement : la fête !","Les invités se lâchent, les témoins investissent la piste, les danses s'enchaînent et les situations improbables ne manquent jamais. C'est souvent là que naissent les souvenirs les plus marquants.","Un bon reportage de mariage doit aussi savoir raconter cette ambiance-là."]}]}
          subtitle4={"Photo et vidéo de mariage : deux manières de raconter votre histoire"}
          intro17={"Une photographie fige un instant précis : un regard, une expression, un geste, conservés pour longtemps."}
          intro18={"La vidéo apporte une autre dimension : elle restitue les voix, les discours, les rires et l'ambiance sonore de votre journée."}
          intro19={"Passionné de photographie et de cinéma depuis toujours, j'ai développé mon expérience dans ces deux univers pour proposer une approche complète de l'image."}
          intro20={"Chez Tioto Films, photo et vidéo s'associent pour raconter votre mariage sous différents angles."}
          intro21={"L'objectif n'est pas d'accumuler les prestations, mais de vous offrir des souvenirs vivants et fidèles à ce que vous avez réellement vécu."}
          intro22={"Chaque couple a ses priorités : nous pouvons donc échanger ensemble pour construire la formule qui vous correspond."}
          subtitle5={"Pourquoi choisir Tioto Films pour votre mariage au Pays Basque ?"}
          intro23={"Derrière Tioto Films, il y a Thomas : passionné d'image depuis toujours, installé au Pays Basque depuis 2022 après plusieurs années consacrées à la photographie professionnelle avant de me spécialiser dans la vidéo de mariage."}
          intro24={"Ce parcours m'a permis de construire une approche qui me ressemble : humaine, spontanée, sans artifice inutile."}
          intro25={"Je suis convaincu qu'un bon photographe de mariage doit savoir se faire discret quand il le faut, tout en restant présent au bon moment."}
          intro26={"J'aime échanger avec les mariés, rencontrer leurs proches et installer une relation de confiance avant le jour J. Plus on se connaît, plus tout devient naturel le moment venu."}
          intro27={"Mon objectif est simple : que vous profitiez pleinement de votre mariage sans vous soucier des photos, avec la certitude que les moments importants seront bien capturés."}
          intro28={"Et si vous aimez les ambiances conviviales, les émotions vraies et les soirées pleines d'énergie, on devrait bien s'entendre !"}
          subtitle6={"Votre photographe de mariage au Pays Basque : discutons de votre projet"}
          intro30={"Vous préparez votre mariage au Pays Basque ? Je serais ravi d'en apprendre plus sur votre projet et d'échanger avec vous."}
          intro31={"Grande réception, célébration intimiste entre proches ou mariage face à l'océan : chaque histoire mérite un reportage qui lui ressemble."}
          intro32={"Nous pourrons discuter ensemble de votre date, de votre lieu de réception, du déroulé de la journée et de vos attentes en photo comme en vidéo."}
          intro33={"Vous n'avez pas encore tout défini ? Aucun souci : il n'est pas nécessaire d'avoir organisé tous les détails pour commencer à en parler."}
          closing1={"Vous cherchez un photographe de mariage au Pays Basque pour des images naturelles, sincères et pleines d'émotion ?"}
          closing2={"Contactez-moi pour me raconter votre histoire — parlons ensemble de votre futur mariage !"}
        />
        <Contact intro="Racontez-moi votre mariage au Pays Basque — date, lieu, ambiance imaginée — je reviens vers vous sous 48h avec mes disponibilités et un devis." />
      </main>
      <Footer />
    </>
  );
}

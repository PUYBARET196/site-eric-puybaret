/* LES ŒUVRES DE LA GALERIE
   Une ligne = une image, dans l’ordre d’affichage :
   identifiant | collection | couleur | description | titre (facultatif) | légende (facultatif)
   - La légende remplace la description sous l’image agrandie. Sans titre, laisser la case vide : description||légende
   - La description sert toujours à la recherche et aux lecteurs d’écran.
   - L’image doit exister en deux tailles : img/s/identifiant.webp (900 px) et img/l/identifiant.webp (2200 px).
   - collections : personnages, betes, paysages, marseille, matieres, code, arbre, bateau
   - couleurs : rouge, or, vert, bleu, nuit, clair
   Les dimensions (largeur x hauteur) sont dans TAILLES, plus bas. */
const OEUVRES = `
aqua1|betes|rouge|Une fillette face à un cavalier monté sur un poisson aux nageoires de feu|Coup de foudre, Altair Proxima V
d01|personnages|nuit|Une femme coiffée d’une anémone, en robe de méduse||Extrait de « Pandore », Gautier-Languereau, 2021
code2|code|bleu|Un serpent enroulé autour d’une petite planète, le Petit Prince et sa rose|Bestiaire|Extrait de « Code 612 », Les Presses de la Cité, 2026
mars7|marseille|bleu|Des parasols blancs au-dessus de la mer, face aux îles|Face au Frioul|Huile sur papier, 2023
d11|personnages|vert|Deux danseuses volent au-dessus d’un champ de coquelicots
d20|betes|vert|Des oiseaux perchés sur un fil dans la brume verte
bateau4|bateau|or|Un tentacule géant salue un petit bateau à vapeur|Bestiaire|Extrait de « Le Bateau de papier », éditions Margot, 2024
aqua3|betes|nuit|Un grand poisson rouge plane au-dessus d’une baleine étoilée
d33|paysages|rouge|Une cité perchée au-dessus d’une mer de brume rose
d47|personnages|bleu|Une dame en robe d’hiver devant un mur enneigé
arbre1|arbre|or|Un enfant au pied d’un arbre-dragon|Personnages|Extrait de « L’Arbre aux mille noms », éditions Zolevara, 2026
d08|betes|clair|Un ours blanc sur la banquise||Extrait de « Rodrigo et les petits papiers », éditions La Martinière, 2019
mars1|marseille|or|Les barques sous le viaduc|Vallon des Auffes|Huile sur papier, 2023
d40|personnages|or|Une sirène dans sa baignoire
d38|paysages|bleu|Un phare-horloge et un plongeon arqué au bord de l’eau
d43|matieres|or|Des oiseaux bleus sur une crosse noire, feuille d’or
code1|code|nuit|Une silhouette devant la ville la nuit, derrière une grande baie vitrée|Personnages|Extrait de « Code 612 », Les Presses de la Cité, 2026
d25|betes|vert|Une grenouille géante et un petit magicien
d09|paysages|clair|Un homme immense au pied de la montagne||Extrait de « Rodrigo et les petits papiers », éditions La Martinière, 2019
aqua2|betes|bleu|Un poisson à l’œil d’or échoué dans la tempête
d18|betes|or|Deux morses en maillot rayé
bateau1|bateau|nuit|Le bateau franchit une vague énorme|Paysages|Extrait de « Le Bateau de papier », éditions Margot, 2024
d29|personnages|clair|Une femme-pétale penchée sur un enfant casqué
mars12|marseille|bleu|Un homme debout à la proue, entre deux falaises blanches|Calanque des contrebandiers|Huile sur papier, 2023
d48|personnages|nuit|Une femme drapée d’or sous un ciel d’étoiles||Extrait de « La Harpe de la Reine », éditions Little Village, 2019
d31|paysages|bleu|Un paquebot grand comme une ville
arbre3|arbre|rouge|Un volcan rouge et des reptiles volants|Paysages|Extrait de « L’Arbre aux mille noms », éditions Zolevara, 2026
d52|betes|vert|Deux gibbons blancs derrière les barreaux
d30|paysages|bleu|Une plage d’hiver, ses cabines et ses baigneurs
d17|personnages|nuit|Une femme au chapeau noir et son perroquet
mars4|marseille|bleu|Un pêcheur démêle ses filets rouges|Pêcheur sur le Vieux-Port|Huile sur papier, 2023
code5|code|bleu|Un camion ambulant sous les palmes|Paysages|Extrait de « Code 612 », Les Presses de la Cité, 2026
d39|paysages|rouge|Un personnage porte une lune au milieu des volcans
d34|personnages|bleu|Un pêcheur vêtu de feuilles, sur son rocher
d16|betes|bleu|Un papillon bleu devant un balcon habité
bateau2|bateau|clair|Un bateau à vapeur soulevé par le vent|Paysages|Extrait de « Le Bateau de papier », éditions Margot, 2024
d07|paysages|nuit|Une maison rouge et un marcheur dans le soir
d26|personnages|or|Un enfant assis sur une branche basse
mars2|marseille|clair|Une façade rose et un cycliste|Roucas Blanc|Huile sur papier, 2023
d21|personnages|or|Trois danseuses et leurs jupes en corolle
d28|matieres|or|Une créature dorée dans un buisson d’or
d49|personnages|clair|Une figure de feuilles rousses, un globe et une horloge
code6|code|or|Des enfants et un conteur sur une plage à l’ombre|Personnages|Extrait de « Code 612 », Les Presses de la Cité, 2026
d14|paysages|nuit|Une deux-chevaux devant un café du bord de mer
aqua4|betes|nuit|Poissons et créatures des grands fonds
d12|personnages|clair|Un jardinier ratisse des feuilles rouges devant une remise
bateau3|bateau|vert|Un équipage serré dans la taverne|Personnages|Extrait de « Le Bateau de papier », éditions Margot, 2024
d50|personnages|nuit|Alice et le lièvre à l’heure du thé
mars6|marseille|bleu|Une promeneuse au bord de l’eau|Matin à la Pointe Rouge|Huile sur papier, 2023
d22|paysages|clair|Une ville renversée et ses rochers noirs
d42|betes|vert|Un insecte vert dans les hautes herbes
d05|personnages|or|Trois élégants passent un portail à rayures
mars5|marseille|nuit|La mer au bout d’une rue à l’ombre|Montredon|Huile sur papier, 2023
arbre2|arbre|vert|Un enfant chevauche un insecte entre les feuilles de ginkgo|Bestiaire|Extrait de « L’Arbre aux mille noms », éditions Zolevara, 2026
d24|personnages|clair|Un géant endormi parmi ses jouets
d10|paysages|or|Une maison blanche au bord d’un fleuve d’or
tresor|matieres|or|Une porte entrouverte dans un mur d’or|Trésor
d13|personnages|clair|Une robe de plumes traverse la rue
d32|personnages|clair|Des musiciens blottis contre un arbre
mars3|marseille|bleu|Les maisons rouges au-dessus de l’eau|Port de Malmousque|Huile sur papier, 2023
d06|personnages|or|Un théâtre rouge et son dragon
d41|personnages|bleu|Un oiseleur bleu et ses oiseaux
bateau6|bateau|rouge|Une pieuvre rose enlace une barque|Bestiaire|Extrait de « Le Bateau de papier », éditions Margot, 2024
code3|code|clair|Un visage au cœur d’une rose|Personnages|Extrait de « Code 612 », Les Presses de la Cité, 2026
d15|matieres|nuit|Une silhouette faite d’écailles turquoise
mars8|marseille|or|Les barques au mouillage dans la calanque|Calanque de Sormiou|Huile sur papier, 2023
d36|personnages|or|Un homme pousse la porte d’une ville claire
d19|personnages|or|Un acrobate arrive devant une procession rouge
d23|paysages|clair|Une maison penchée contre un rocher noir
mars9|marseille|clair|Sur la digue, sous un grand nuage|Anse de la Vieille Chapelle|Huile sur papier, 2023
d04|personnages|bleu|Un marin à la coiffe immense, étoile au front
bateau5|bateau|bleu|Le petit marin remonte un drôle de poisson|Personnages|Extrait de « Le Bateau de papier », éditions Margot, 2024
mat1|matieres|bleu|Une créature moelleuse et colorée|Doux
code4|code|vert|Trois baobabs enserrent une petite planète rouge|Paysages|Extrait de « Code 612 », Les Presses de la Cité, 2026
mars10|marseille|nuit|Les vagues contre l’escalier de pierre|Bain des Dames|Huile sur papier, 2023
d37|personnages|clair|Une femme à l’écart d’une assemblée en costume
d51|personnages|rouge|Des enfants dans une robe de feuilles rousses
mars11|marseille|or|La descente au soleil, entre les murs jaunes|Descente vers le vallon des Auffes|Huile sur papier, 2023
escalier|marseille|bleu|Un escalier blanc plonge vers la mer|Escalier à Malmousque|Huile sur papier, 2023
`.trim().split('\n').map(l => {
  const [id, col, teinte, desc, titre, legende] = l.split('|');
  return { id, col, teinte, desc, titre, legende };
});
const TAILLES = {aqua1:[3896,2560], d01:[1642,846], code2:[2734,3834], mars7:[3056,2122], d11:[3485,1795], d20:[2390,1231], bateau4:[8238,6334], aqua3:[2910,2423], d33:[6631,3416], d47:[3981,2051], arbre1:[5787,4091], d08:[7108,3662], mars1:[3400,2491], d40:[3295,1697], d38:[3851,1984], d43:[7792,4014], code1:[2487,3202], d25:[3696,1904], d09:[7112,3664], aqua2:[3741,1733], d18:[1716,884], bateau1:[7372,6063], d29:[8973,4622], mars12:[2405,3054], d48:[3704,1908], d31:[3928,2118], arbre3:[5787,4100], d52:[2836,1461], d30:[6444,1713], d17:[1716,884], mars4:[4111,2840], code5:[2653,3419], d39:[6734,3469], d34:[7134,3675], d16:[3264,1681], bateau2:[8106,6234], d07:[3132,1613], d26:[3616,1863], mars2:[2830,4164], d21:[3504,1805], d28:[2553,1315], d49:[3264,1681], code6:[2721,3488], d14:[3737,1925], aqua4:[8285,3598], d12:[3680,1896], bateau3:[4448,6386], d50:[3562,1835], mars6:[3391,2472], d22:[2574,1326], d42:[2886,1487], d05:[3218,1658], mars5:[4146,5579], arbre2:[5787,4091], d24:[2028,1045], d10:[6021,3163], tresor:[3679,4326], d13:[3487,1796], d32:[8995,4634], mars3:[2797,4048], d06:[3374,1738], d41:[8464,4360], bateau6:[8223,6333], code3:[2496,2739], d15:[8092,4169], mars8:[1600,1049], d36:[2486,1281], d19:[2528,1302], d23:[2534,1305], mars9:[2789,2056], d04:[2007,1034], bateau5:[4758,6782], mat1:[3570,4386], code4:[3250,3625], mars10:[2769,2055], d37:[2657,1369], d51:[3083,1588], mars11:[4156,2794], escalier:[4153,5568]};

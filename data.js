const UNIVERSITES = [
  {
    id: "uac",
    nom: "Université d’Abomey-Calavi",
    sigle: "UAC",
    ville: "Abomey-Calavi",
    type: "Université publique",
    description: "Université publique multidisciplinaire dédiée à la formation, à la recherche scientifique et au développement économique du Bénin.",
    site: "https://www.uac.bj/",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
    facultes: [
      { id:"uac-fsa", nom:"Faculté des Sciences Agronomiques", domaine:"Agriculture" },
      { id:"uac-fa", nom:"Faculté des Lettres, Langues, Arts et Sciences Humaines", domaine:"Lettres et sciences humaines" },
      { id:"uac-faseg", nom:"Faculté des Sciences Économiques et de Gestion", domaine:"Économie et gestion" },
      { id:"uac-fp", nom:"Faculté de Droit et de Science Politique", domaine:"Droit et sciences politiques" },
      { id:"uac-fs", nom:"Faculté des Sciences et Techniques", domaine:"Sciences et technologies" },
      { id:"uac-fssh", nom:"Faculté des Sciences de la Santé", domaine:"Santé" }
    ],
    filieres: [
      { id:"uac-agronomie", nom:"Agronomie", faculte:"Faculté des Sciences Agronomiques", domaine:"Agriculture", niveau:"Licence", duree:"3 ans", description:"Formation aux productions végétales, à la gestion des exploitations agricoles et au développement rural." },
      { id:"uac-droit", nom:"Droit", faculte:"Faculté de Droit et de Science Politique", domaine:"Droit et sciences politiques", niveau:"Licence", duree:"3 ans", description:"Formation en droit privé, droit public, relations internationales et sciences politiques." },
      { id:"uac-gestion", nom:"Sciences de gestion", faculte:"Faculté des Sciences Économiques et de Gestion", domaine:"Économie et gestion", niveau:"Licence", duree:"3 ans", description:"Formation en management, comptabilité, finance, marketing et entrepreneuriat." },
      { id:"uac-informatique", nom:"Informatique", faculte:"Faculté des Sciences et Techniques", domaine:"Sciences et technologies", niveau:"Licence", duree:"3 ans", description:"Formation en programmation, réseaux, bases de données, développement web et systèmes d’information." }
    ]
  },
  {
    id: "up",
    nom: "Université de Parakou",
    sigle: "UP",
    ville: "Parakou",
    type: "Université publique",
    description: "Université publique du nord du Bénin, offrant des formations dans les sciences, la santé, les lettres, le droit, l’économie et les sciences agronomiques.",
    site: "https://www.univ-parakou.bj/",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    facultes: [
      { id:"up-fss", nom:"Faculté des Sciences et Techniques", domaine:"Sciences et technologies" },
      { id:"up-fsa", nom:"Faculté d’Agronomie", domaine:"Agriculture" },
      { id:"up-fdsp", nom:"Faculté de Droit et de Science Politique", domaine:"Droit et sciences politiques" },
      { id:"up-fseg", nom:"Faculté des Sciences Économiques et de Gestion", domaine:"Économie et gestion" },
      { id:"up-flash", nom:"Faculté des Lettres, Arts et Sciences Humaines", domaine:"Lettres et sciences humaines" },
      { id:"up-fss", nom:"Faculté des Sciences de la Santé", domaine:"Santé" }
    ],
    filieres: [
      { id:"up-agronomie", nom:"Agronomie", faculte:"Faculté d’Agronomie", domaine:"Agriculture", niveau:"Licence", duree:"3 ans", description:"Formation aux techniques agricoles, à la production animale et végétale ainsi qu’au développement rural." },
      { id:"up-medecine", nom:"Médecine", faculte:"Faculté des Sciences de la Santé", domaine:"Santé", niveau:"Doctorat", duree:"7 ans", description:"Formation des médecins généralistes, avec des enseignements cliniques, biomédicaux et communautaires." },
      { id:"up-droit", nom:"Droit", faculte:"Faculté de Droit et de Science Politique", domaine:"Droit et sciences politiques", niveau:"Licence", duree:"3 ans", description:"Formation juridique générale et spécialisée dans les branches du droit." },
      { id:"up-economie", nom:"Sciences économiques", faculte:"Faculté des Sciences Économiques et de Gestion", domaine:"Économie et gestion", niveau:"Licence", duree:"3 ans", description:"Formation en économie, statistiques, gestion et analyse des politiques publiques." }
    ]
  },
  {
    id: "unstim",
    nom: "Université Nationale des Sciences, Technologies, Ingénierie et Mathématiques",
    sigle: "UNSTIM",
    ville: "Abomey",
    type: "Université publique spécialisée",
    description: "Université publique spécialisée dans les sciences, technologies, ingénierie, mathématiques et innovation.",
    site: "https://unstim.bj/",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
    facultes: [
      { id:"unstim-institut", nom:"Instituts et écoles scientifiques", domaine:"Sciences et technologies" }
    ],
    filieres: [
      { id:"unstim-genie-informatique", nom:"Génie informatique", faculte:"Instituts et écoles scientifiques", domaine:"Sciences et technologies", niveau:"Licence", duree:"3 ans", description:"Formation en développement logiciel, réseaux, intelligence artificielle, cybersécurité et systèmes embarqués." },
      { id:"unstim-mathematiques", nom:"Mathématiques appliquées", faculte:"Instituts et écoles scientifiques", domaine:"Sciences et technologies", niveau:"Licence", duree:"3 ans", description:"Formation en analyse, statistiques, modélisation, optimisation et data science." },
      { id:"unstim-genie-electrique", nom:"Génie électrique", faculte:"Instituts et écoles scientifiques", domaine:"Sciences et technologies", niveau:"Licence", duree:"3 ans", description:"Formation en électronique, énergie, automatique, télécommunications et systèmes électriques." }
    ]
  },
  {
    id: "una",
    nom: "Université Nationale d’Agriculture",
    sigle: "UNA",
    ville: "Kétou",
    type: "Université publique spécialisée",
    description: "Université publique dédiée aux sciences agronomiques, à l’élevage, à l’agroalimentaire, à l’environnement et au développement rural.",
    site: "https://una.bj/",
    image: "https://images.unsplash.com/photo-1500651230702-0e2cbf7b6a5b?auto=format&fit=crop&w=1200&q=80",
    facultes: [
      { id:"una-fsa", nom:"Faculté des Sciences Agronomiques", domaine:"Agriculture" },
      { id:"una-ise", nom:"Institut des Sciences de l’Environnement", domaine:"Environnement" }
    ],
    filieres: [
      { id:"una-agronomie", nom:"Agronomie", faculte:"Faculté des Sciences Agronomiques", domaine:"Agriculture", niveau:"Licence", duree:"3 ans", description:"Formation aux productions végétales, à la protection des cultures et à la gestion durable des exploitations." },
      { id:"una-elevage", nom:"Production animale", faculte:"Faculté des Sciences Agronomiques", domaine:"Agriculture", niveau:"Licence", duree:"3 ans", description:"Formation en élevage, nutrition animale, santé animale et gestion des productions." },
      { id:"una-environnement", nom:"Environnement", faculte:"Institut des Sciences de l’Environnement", domaine:"Environnement", niveau:"Licence", duree:"3 ans", description:"Formation en gestion des ressources naturelles, changement climatique, eau, sols et développement durable." }
    ]
  }
];

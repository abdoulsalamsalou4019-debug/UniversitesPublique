# UniversitesPubliquesBJ

Prototype de site web en français présentant les universités publiques du Bénin,
leurs facultés, écoles, instituts et filières de formation.

## Contenu initial

- Université d’Abomey-Calavi (UAC)
- Université de Parakou (UP)
- Université Nationale des Sciences, Technologies, Ingénierie et Mathématiques (UNSTIM)
- Université Nationale d’Agriculture (UNA)

## Pages

- `index.html` : accueil et recherche de filières
- `universites.html` : répertoire des universités
- `universite.html` : fiche détaillée d’une université
- `filieres.html` : catalogue des filières avec filtres
- `filiere.html` : fiche détaillée d’une filière
- `admin.html` : prototype du tableau de bord administrateur

## Administration

Le prototype d’administration permet d’ajouter des universités, facultés et filières,
ainsi que des images via une URL ou un fichier local. Les données sont enregistrées
dans le navigateur pour la démonstration.

Pour une version production, connecter :

- PostgreSQL pour les données
- Supabase Auth ou Clerk pour les comptes administrateurs
- Supabase Storage ou Cloudinary pour les images
- Vercel pour l’hébergement

## Déploiement

1. Créez un dépôt GitHub et importez ce dossier.
2. Connectez le dépôt à Vercel.
3. Ajoutez les variables d’environnement de la base de données et du stockage.
4. Déployez.
5. Achetez et connectez `universitespubliquesbj.com`.

## Sécurité

- Ne stockez jamais de mot de passe en clair.
- Utilisez un mot de passe administrateur unique d’au moins 12 caractères.
- Activez l’authentification à deux facteurs lorsque disponible.
- Limitez l’accès administrateur aux personnes autorisées.

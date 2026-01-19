
APPLICATION WEB DE GESTION DES EVENEMENTS

1. Présentation du projet

Ce projet consiste à développer une application web de gestion d’évènements en utilisant TypeScript, HTML et CSS.
L’application permet de créer, afficher et gérer des
évènements, ainsi que gérer les inscriptions des utilisateurs à ces évènements

Conformément aux consignes, aucune base de données externe n’est utilisée.
Les données sont stockées dans des tableaux et persistées à l’aide du localStorage.


2. Objectifs du projet

-Mettre en pratique la programmation orientée objet (concepts de la POO)

-Manipuler le DOM avec TypeScript

-Gérer des formulaires HTML

-Comprendre le fonctionnement des évènements JavaScript

-Stocker et récupérer des données côté utilisateurs


3. Technologies utilisées

-HTML5

-CSS

-TypeScript

-JavaScript 

-LocalStorage

-sessionStorage

4. Fonctionnalités développées

Fonctionnalité              	        Statut (OK / partiel / non fait)
Création d’évènements	                    ok
Affichage de la liste complète	            ok
Filtre par catégorie	                    ok
Page détail d’un événement	                ok
Inscription d’un utilisateur	            ok
Vérification des doublons	                ok
Gestion capacité & places restantes	        ok
(Bonus) Mode sombre / responsive	        Non fait / ok


5. Structure du projet

event-app/
│── index.html
│── styles/
│ └── main.css
│── dist/          ← fichiers compilés
│── src/
│ ├── models/      ← événement, utilisateur, inscription , login
| |-- pages/       ← dasboard, event_form , login
│ └── main.ts      ← point d’entrée
│── tsconfig.json
│── package.json
│── .gitignore
└── README.md

6. Installation & lancement

1) Installer les dépendances

npm install

2) Compiler le TypeScript

npm start 

3) Ouvrir le projet

→ ouvrir index.html dans un navigateur
→ ou utiliser un Live Server (VS Code)

7.Mode d’utilisation de l’application

🔹 Comment créer un évènement ?

deja pour creer un evenement il te faut etre un administrateur de l'applicteur. un premier formulaire d'authentification est soumis lorsque l'admin clique sur le bouton creer un evenement de la page d'acceuil. puis une fois authentifier ca ramene l'admin vers le dashboard ou il doit cliquer sur le bouton "nouveau evenement " pour creer un evenement dant le formulaire de creation d'un evenement

🔹 Comment filtrer ou rechercher ?

pour filtrer ou rechercher un evenement l'utilisateur saisit la categorie de l'evenement a rechercher dans la barres de recheche de la page d'acceuil

🔹 Comment s’inscrire ?

une fois dans la page d'acceuil du site . l'utilisateur clique sur le bouton s'inscrire ou il pouura s'incrire a un evenement donne

🔹 Que se passe-t-il si l'événement est plein ?

si un evenement est plein un message est fournit a l'utilisateur lors de son inscription pour lui informer que le nombres de places pour l'evenement est atteinte


8. Fonctionnement général

 -L’utilisateur crée un évènement à l’aide d’un formulaire
 -L’évènement est ajouté à un tableau
 -Le tableau est sauvegardé dans le localStorage
 -Les évènements sont affichés sur le dashboard
 -Un utilisateur peut s’inscrire à un évènement
 -Les inscriptions sont conservées localement

9. Captures d’écran
  
CAPTURE                                 LIENS 
Page d’accueil (liste d'événements)     ![alt text](acceuil.png)

Page détail d’un événement              ![alt text](<Eventia - Gestion d'événements - Google Chrome 29_12_2025 12_14_03.png>)

Formulaire d’inscription                ![alt text](<Eventia - Gestion d'événements - Google Chrome 29_12_2025 14_17_05.png>)

(Bonus) vue mobile / responsive         ![alt text](<Eventia - Gestion d'événements - Google Chrome 29_12_2025 12_17_35-1.png>)

10. Conclusion

Ce projet permet d’appliquer les bases du développement web moderne avec TypeScript tout en respectant les contraintes imposées.
Il met en évidence la gestion des évènements, des utilisateurs et des inscriptions sans recourir à un serveur ou une base de données . le filtrage s'effectue proprement ainsi que la creation , la modification et la suppression d'un evenement

difficultes rencontres.
- faire fonctionner l'option d'inscription d'un utilisateur et la creation d'un evenement
- modifier un evenement


11. Auteur
 
FOULEFACK DJEUFACK ACHLEY DANIELLE
2425l101
daniel.foulefack@saintjeaningenieur.org
Projet académique – Application Web de Gestion d’Évènements
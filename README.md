# Fiche Cycle — Filtration

Fiche de cycle de filtration (JF1 / JF2) pour Windows : Vorlauf, BBT (FAT, PLT, additifs), Naclauf, historique.

## Installer

Télécharger `Fiche-Cycle-Setup-x.y.z.exe` dans la dernière version :
https://github.com/joo579/fiche-cycle/releases/latest

Windows peut afficher « Windows a protégé votre ordinateur » (programme non signé) :
cliquer sur « Informations complémentaires » puis « Exécuter quand même ».

## Mises à jour

Le programme installé vérifie au démarrage (puis toutes les 5 minutes) s'il existe
une nouvelle version ici. Il la télécharge seul, puis propose
« Redémarrer ». Les cycles enregistrés ne sont pas touchés.

Pour publier une nouvelle version : augmenter `version` dans `package.json`
(ex. 1.0.1) et envoyer la modification sur `main`.
GitHub fabrique l'installateur et le publie automatiquement
(onglet **Actions**, puis **Releases**).

## Données

Enregistrées uniquement sur l'ordinateur : `%APPDATA%\Fiche Cycle\fiche-cycle-donnees.json`
(+ copie de secours `.bak`). Elles ne sont jamais envoyées sur GitHub.

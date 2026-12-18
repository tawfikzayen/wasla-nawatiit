# Wasla · démo en direct pour le jury

Le jury scanne un QR code, réserve une place sur son téléphone, et le louage se remplit en direct sur le grand écran. À 8/8, le louage part et la notification « Wsolt ✓ » apparaît.

## Lancer la démo

1. Ouvrir un terminal dans ce dossier et lancer :

   ```
   node server.js
   ```

   La première fois, Windows demande d’autoriser Node.js sur le réseau : cocher **Réseaux privés et Réseaux publics**, puis accepter. Windows classe souvent le Wi-Fi d’une école en « public ».

2. Sur le projecteur, ouvrir **http://localhost:3000/board** en plein écran (F11).
3. Les téléphones doivent être sur **le même Wi-Fi que l’ordinateur**. Ils scannent le QR code affiché, ou tapent l’adresse écrite dessous.

## La révélation cinématique

Ouvrir **reveal.html** (double-clic, marche sans Internet) ou **http://localhost:3000/reveal**, appuyer sur **F** pour le plein écran, puis **Espace** pour lancer. Environ 60 secondes : la carte de la Tunisie se dessine, l’attente sans heure de départ s’affiche, les lignes de louage s’allument, les louages se remplissent à 8/8 et partent, puis tout se rejoint dans le W et « Wasla » apparaît. **R** recommence.

À jouer juste après la finale, à la place de la diapositive de révélation.

## Touches sur le grand écran

| Touche | Effet |
|---|---|
| **S** | Ajoute une réservation simulée |
| **F** | Remplit le louage automatiquement (secours si le Wi-Fi ne marche pas) |
| **R** | Recommence à zéro |

## Le jour J

- **Wi-Fi de la salle :** beaucoup de réseaux d’école isolent les appareils entre eux. Si les téléphones n’arrivent pas à ouvrir la page, activer le **point d’accès mobile** de Windows sur l’ordinateur, y connecter les téléphones, puis relancer `node server.js` (le QR prend alors l’adresse du point d’accès, 192.168.137.1).
- **Mauvaise adresse dans le QR :** lancer `node server.js 192.168.x.x` avec l’adresse Wi-Fi de l’ordinateur (`ipconfig`).
- **Plan de secours :** si rien ne se connecte, appuyer sur **F**. La démo se joue toute seule, en 6 secondes.
- **Répéter deux fois** avant le jour J, dont une fois dans la salle, avec le projecteur.

## Texte pour l’animateur

« Membres du jury, sortez vos téléphones. Scannez ce code et réservez votre place pour Sousse. »
(Le louage se remplit, les prénoms apparaissent.)
« Huit places, réservées sans faire la queue. Le louage part dès qu’il est plein, et la famille sait déjà que vous êtes en route. C’est Wasla. »

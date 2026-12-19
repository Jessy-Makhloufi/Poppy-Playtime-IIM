function tabSwitch(tabName1,tabName2,animationName,activeButton) {
    let tab1 = document.getElementById(tabName1);
    let tab2 = document.getElementById(tabName2);
    tab1.style.display = "block";
    tab2.style.display = "none";
    document.querySelectorAll(".tabs button").forEach(button => button.removeAttribute("aria-current"));
    activeButton.setAttribute("aria-current", "page");
    tab1.style.animation = "none";
    void tab1.offsetWidth;
    tab1.style.animation = `${animationName} 400ms ease-out`;
}
let combattant1=null;
let combattant2=null;
let etat = false;
let etat1 = false;
let etat2 = false;
let etat3 = false;
let etat4 = false;
let messageCombatFr = "Choisis deux personnages";
let messageCombatEn = "Choose two characters";

function afficherMessageCombat(francais, anglais) {
    messageCombatFr = francais;
    messageCombatEn = anglais;
    document.getElementById("m3").textContent = etat ? anglais : francais;
}

function actualiserPVCombat() {
    const prefixePV = etat ? "HP" : "PV";
    document.getElementById("m1").textContent = `${prefixePV} :${combattant1 ? ` ${combattant1.pv}` : ""}`;
    document.getElementById("m2").textContent = `${prefixePV} :${combattant2 ? ` ${combattant2.pv}` : ""}`;
}

function actualiserLangueCombat() {
    actualiserPVCombat();
    document.getElementById("pv").textContent = etat ? "Start fight" : "Commencer le combat";
    document.getElementById("rejouer").textContent = etat ? "Play again" : "Recommencer";
    document.getElementById("m3").textContent = etat ? messageCombatEn : messageCombatFr;
}

document.addEventListener("animationend", event => {
    if (event.animationName === "spin" && event.target instanceof HTMLImageElement) {
        event.target.style.animation = "none";
    }
});
class huggy_wuggy {
    constructor() {
        this.nom="Huggy Wuggy"
        this.image = new Image();
        this.image.src = "image/Scary_Huggy_Wuggy.png";
        this.pv = 100;
        this.attack = 35;
        this.defense = 15;
        this.speed = 7;
        this.agility = 15;
    }
}
class Mommy_long_legs {
    constructor() {
        this.nom="Mommy Long Legs"
        this.image = new Image();
        this.image.src = "image/MLL.png";
        this.pv = 100; 
        this.attack = 30;
        this.defense = 10;
        this.speed = 5;
        this.agility = 20;
    }
}
class Cat_Nap {
    constructor() {
        this.nom="Cat Nap"
        this.image = new Image();
        this.image.src = "image/CatNap_Rendu.png";
        this.pv = 100;
        this.attack = 40;
        this.defense = 10;
        this.speed = 10;
        this.agility = 10;
    }
}
class Player {
    constructor() {
        this.nom="Player"
        this.image = new Image();
        this.image.src = "image/PlayerGreenHand.png";
        this.pv = Infinity;
        this.attack = Infinity;
        this.defense = Infinity;
        this.speed = Infinity;
        this.agility = Infinity;
    }
}
class Queue {
    constructor() {
        this.elements = [];
    }
    ajouter(element) {
        this.elements.push(element); // Arrive à la fin
    }
    retirer() {
        return this.elements.shift(); // Retire le premier
    }
    estVide() {
        return this.elements.length === 0;
    }

    premier() {
        return this.elements[0];
    }
    taille() {
        return this.elements.length;
    }
}
function choix1(hw,mll,cn){
    if (hw==true){
        const huggy = new huggy_wuggy();
        huggy.image.classList.add("gauche");
        document.getElementById("personnage1").appendChild(huggy.image);
        return huggy
    }
    else if (mll==true){
        const mommy = new Mommy_long_legs();
        mommy.image.classList.add("gauche");
        document.getElementById("personnage1").appendChild(mommy.image);
        return mommy
    }
    else if (cn){
        const cat = new Cat_Nap();
        cat.image.classList.add("gauche");
        document.getElementById("personnage1").appendChild(cat.image);
        return cat
    }
}
function choix2(hw,mll,cn){
    if (hw==true){
        const huggy = new huggy_wuggy();
        huggy.image.classList.add("droite");
        document.getElementById("personnage2").appendChild(huggy.image);
        return huggy
    }
    else if (mll==true){
        const mommy = new Mommy_long_legs();
        mommy.image.classList.add("droite");
        document.getElementById("personnage2").appendChild(mommy.image);
        return mommy
    }
    else if (cn){
        const cat = new Cat_Nap();
        cat.image.classList.add("droite");
        document.getElementById("personnage2").appendChild(cat.image);
        return cat
    }
}
function lancer(){
    const bouton = document.getElementById("pv");
    bouton.style.visibility = "hidden";
    if (!combattant1 || !combattant2) {
        afficherMessageCombat(
            "Choisis les deux personnages avant de lancer le combat.",
            "Choose both characters before starting the fight."
        );
        return;
    }
    const file=ordre(combattant1,combattant2);
    fight(file);
}
function ordre(p1,p2) {
    const file=new Queue()
    if (p1.speed > p2.speed) {
        file.ajouter(p1);
        file.ajouter(p2);}
    else{
        file.ajouter(p2);
        file.ajouter(p1);
        }
    return file
}
async function fight(file){
    actualiserPVCombat();
    afficherMessageCombat("Le combat commence", "The fight begins");

    while(file.taille() === 2){
        const act1=file.retirer();
        const act2=file.retirer();
        let messageFr;
        let messageEn;

        if(Math.random() >= 0.7){
            messageFr = `L’attaque de ${act1.nom} a été esquivée par ${act2.nom}`;
            messageEn = `${act1.nom}'s attack was dodged by ${act2.nom}`;
        }
        else{
            const degats=Math.max(0, act1.attack-act2.defense);
            act2.pv -= degats;
            if (act2.pv<=0){
                act2.pv=0
            }
            messageFr = `${act1.nom} attaque ${act2.nom} et inflige ${degats} dégâts`;
            messageEn = `${act1.nom} attacks ${act2.nom} and deals ${degats} damage`;
        }

        actualiserPVCombat();
        afficherMessageCombat(messageFr, messageEn);

        if(act2.pv <= 0){
            afficherMessageCombat(`${act1.nom} a gagné !`, `${act1.nom} wins!`);
            document.getElementById("rejouer").style.visibility = "visible";
            return;
        }

        file.ajouter(act2);
        file.ajouter(act1);
        await pause(2000);
    }
}
function pause(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}
function rejouer(){
    combattant1 = null;
    combattant2 = null;

    document.querySelectorAll("#combat img.gauche, #combat img.droite").forEach(image => image.remove());

    ["b1", "b2", "b3"].forEach(id => {
        document.getElementById(id).style.visibility = "visible";
    });
    ["b4", "b5", "b6"].forEach(id => {
        document.getElementById(id).style.visibility = "hidden";
    });

    document.getElementById("pv").style.visibility = "hidden";
    document.getElementById("rejouer").style.visibility = "hidden";
    actualiserPVCombat();
    afficherMessageCombat("Choisis deux personnages", "Choose two characters");
}
function bouton_huggy(b1,b2,b3,b4,b5,b6){
    b1 = document.getElementById(b1);
    b2 = document.getElementById(b2);
    b3 = document.getElementById(b3);
    b4 = document.getElementById(b4);
    b5 = document.getElementById(b5);
    b6 = document.getElementById(b6);
    b1.style.visibility="hidden"
    b2.style.visibility="hidden"
    b3.style.visibility="hidden"
    b4.style.visibility="hidden"
    b5.style.visibility="visible"
    b6.style.visibility="visible"
    combattant1=choix1(true,false,false);
}
function bouton_mommy(b1,b2,b3,b4,b5,b6){
    b1 = document.getElementById(b1);
    b2 = document.getElementById(b2);
    b3 = document.getElementById(b3);
    b4 = document.getElementById(b4);
    b5 = document.getElementById(b5);
    b6 = document.getElementById(b6);
    b1.style.visibility="hidden"
    b2.style.visibility="hidden"
    b3.style.visibility="hidden"
    b4.style.visibility="visible"
    b5.style.visibility="hidden"
    b6.style.visibility="visible"
    combattant1=choix1(false,true,false);
}
function bouton_cat(b1,b2,b3,b4,b5,b6){
    b1 = document.getElementById(b1);
    b2 = document.getElementById(b2);
    b3 = document.getElementById(b3);
    b4 = document.getElementById(b4);
    b5 = document.getElementById(b5);
    b6 = document.getElementById(b6);
    b1.style.visibility="hidden"
    b2.style.visibility="hidden"
    b3.style.visibility="hidden"
    b4.style.visibility="visible"
    b5.style.visibility="visible"
    b6.style.visibility="hidden"
    combattant1=choix1(false,false,true);
}
function bouton_huggy1(b1,b2,b3,b4,b5,b6,pv){
    b1 = document.getElementById(b1);
    b2 = document.getElementById(b2);
    b3 = document.getElementById(b3);
    b4 = document.getElementById(b4);
    b5 = document.getElementById(b5);
    b6 = document.getElementById(b6);
    pv = document.getElementById(pv);
    b1.style.visibility="hidden"
    b2.style.visibility="hidden"
    b3.style.visibility="hidden"
    b4.style.visibility="hidden"
    b5.style.visibility="hidden"
    b6.style.visibility="hidden"
    pv.style.visibility="visible"
    combattant2=choix2(true,false,false);
}
function bouton_mommy1(b1,b2,b3,b4,b5,b6,pv){
    b1 = document.getElementById(b1);
    b2 = document.getElementById(b2);
    b3 = document.getElementById(b3);
    b4 = document.getElementById(b4);
    b5 = document.getElementById(b5);
    b6 = document.getElementById(b6);
    pv = document.getElementById(pv);
    b1.style.visibility="hidden"
    b2.style.visibility="hidden"
    b3.style.visibility="hidden"
    b4.style.visibility="hidden"
    b5.style.visibility="hidden"
    b6.style.visibility="hidden"
    pv.style.visibility="visible"
    combattant2=choix2(false,true,false);
}function bouton_cat1(b1,b2,b3,b4,b5,b6,pv){
    b1 = document.getElementById(b1);
    b2 = document.getElementById(b2);
    b3 = document.getElementById(b3);
    b4 = document.getElementById(b4);
    b5 = document.getElementById(b5);
    b6 = document.getElementById(b6);
    pv = document.getElementById(pv);
    b1.style.visibility="hidden"
    b2.style.visibility="hidden"
    b3.style.visibility="hidden"
    b4.style.visibility="hidden"
    b5.style.visibility="hidden"
    b6.style.visibility="hidden"
    pv.style.visibility="visible"
    combattant2=choix2(false,false,true);
}
function langue_change(){
        p=document.getElementById("p")
        p1=document.getElementById("p1")
        p2=document.getElementById("p2")
        p3=document.getElementById("p3")
        a=document.getElementById("a")
        a1=document.getElementById("a1")
        a2=document.getElementById("a2")
        a3=document.getElementById("a3")
        if (etat==false){
        document.querySelector("#lg img").src = "image/toggle_on.png";
        etat=true;
        document.getElementById("a").textContent = "From the game's beginnings to today:";
        document.getElementById("a1").textContent = "Who is Mob Games?";
        document.getElementById("a2").textContent = "Music, partnerships and fan creations:";
        document.getElementById("a3").textContent = "Help";
        document.getElementById("boutton1").textContent = "Main page";
        document.getElementById("boutton2").textContent = "Cards page";
        p.textContent="Poppy Playtime, developed by Mob Entertainment, was an independent survival horror game. Since then, the studio has grown, and its games can now be considered AAA titles."
        p1.textContent="The idea for Poppy Playtime originally came from game director Isaac Christopherson. He noted that many indie horror games were called “walking simulators,” which inspired MOB Games to create a game with more engaging gameplay while remaining exciting, terrifying and unique."
        p2.textContent="Mob Games was founded in 2015 by Seth and Zach Belanger under the name EnchantedMob. The company quickly built a fan community. The founders later opened an office in St. Louis, Missouri, in the United States. Zach and Micah Preciado from ZAMination joined as creative directors, and other animators joined to help bring Seth and Zach’s vision to life. The company later changed its name to Mob Entertainment, marking the beginning of a new era."
        p3.textContent="Poppy Playtime is a horror game that has brought together a large fan community. The franchise has collaborated with influencers and artists such as CG5, who created music inspired by its universe, including “Sleep Well” for Chapter 3 and “Wrong Side Out” for Chapter 5. Fans also create songs, animations, videos and theories about the characters and story. This shows how the community helps bring the game’s universe to life."
    }
    else{
        document.querySelector("#lg img").src = "image/toggle_off.png";
        etat=false;
        document.getElementById("a").textContent = "Des débuts du jeu à aujourd’hui :";
        document.getElementById("a1").textContent = "Qui est Mob Games ?";
        document.getElementById("a2").textContent = "Les musiques, les partenariats et les créations de fans :";
        document.getElementById("a3").textContent = "Aide";
        document.getElementById("boutton1").textContent = "Page principale";
        document.getElementById("boutton2").textContent = "Page des cartes";
        p.textContent="Poppy Playtime, développé par Mob Entertainment, était un jeu indépendant de type survival horror. Le studio s’est ensuite développé et, aujourd’hui, on peut considérer ses jeux comme des AAA."
        p1.textContent="L’idée de Poppy Playtime a été imaginée à l’origine par le directeur du jeu, Isaac Christopherson. Il expliquait que beaucoup de jeux d’horreur indépendants étaient qualifiés de « walking simulators ». MOB Games a donc voulu créer un jeu au gameplay moins banal, tout en restant passionnant, terrifiant et unique."
        p2.textContent="L’entreprise Mob Games a été fondée en 2015 par Seth et Zach Belanger, sous le nom d’EnchantedMob. Elle a rapidement rassemblé une communauté de fans. Les fondateurs ont ensuite décidé de passer à l’étape supérieure et d’ouvrir un bureau à Saint-Louis, dans le Missouri, aux États-Unis. Zach et Micah Preciado, de ZAMination, les ont rejoints en tant que directeurs créatifs. D’autres animateurs ont également intégré l’entreprise pour contribuer à concrétiser la vision de Seth et Zach. Plus tard, la société a changé de nom pour devenir Mob Entertainment, marquant ainsi le début d’une nouvelle ère."
        p3.textContent="Poppy Playtime est un jeu d’horreur qui a rassemblé une grande communauté de fans. La licence a notamment collaboré avec des influenceurs et des artistes comme CG5, qui a créé des musiques inspirées de son univers, telles que « Sleep Well » pour le chapitre 3 et « Wrong Side Out » pour le chapitre 5. De leur côté, les fans créent leurs propres chansons, animations, vidéos et théories autour des personnages et de l’histoire. Cela montre que la communauté contribue activement à faire vivre l’univers du jeu."
    }
    actualiserLangueCombat();
}
function langue_change1(){
    if (etat1==false){
        etat1=true;
        document.querySelector("#lg1 img").src = "image/toggle_on.png";
        document.getElementById("p4").textContent = "Poppy Playtime was well received when it first launched in 2021. Its atmosphere, story and character design were praised, and it was compared to the Five Nights at Freddy’s franchise. Austin Geiger of Screen Rant described Poppy Playtime as “more engaging” than FNAF: Security Breach. However, the first chapter was criticized for its short length, estimated at about 30 to 45 minutes."
        document.getElementById("p5").textContent = "Chapter 2 received mixed reviews on Steam. Its voice acting and ending were praised, but it was also criticized for numerous bugs and performance issues, including audio glitches, crashes, lag and the so-called “Barry glitch.”"
        document.getElementById("p6").textContent = "Chapter 3 received generally positive reviews from the community and players, who praised its darker, more horrifying atmosphere and its antagonist, CatNap. However, the game was also criticized for optimization issues at launch, long loading times and collision bugs that allowed players to pass through the environment."
        document.getElementById("p7").textContent = "Chapter 4 was praised for significantly expanding the lore of Playtime Co. and introducing more complex puzzles, but feedback on its difficulty was mixed. Some players reported frame-rate drops in large, complex areas and recurring issues with the monsters’ AI during chase sequences, such as the one involving Yarnaby."
        document.getElementById("p8").textContent = "Chapter 5 received very positive reviews for its thrilling conclusion and ambitious art direction, although some players felt it was too short. It was also criticized for recurring lip-sync issues in cutscenes, audio bugs that cut out sound effects, and occasional crashes on some PC configurations."
        document.getElementById("a9").textContent = "Help"
        document.getElementById("a4").textContent = "Chapter 1:"
        document.getElementById("a5").textContent = "Chapter 2:"
        document.getElementById("a6").textContent = "Chapter 3:"
        document.getElementById("a7").textContent = "Chapter 4:"
        document.getElementById("a8").textContent = "Chapter 5:"
        document.getElementById("p9").textContent = "From the game's beginnings to today:"
        document.getElementById("a10").textContent = "← Back to the main page"
    }
    else {
        etat1=false;
        document.querySelector("#lg1 img").src = "image/toggle_off.png";
        document.getElementById("p4").textContent = "Poppy Playtime a été bien accueilli lors de sa sortie en 2021 : son atmosphère, son histoire et la conception de ses personnages ont été saluées. Le jeu a également été comparé à la franchise Five Nights at Freddy’s. Austin Geiger, de Screen Rant, a qualifié Poppy Playtime de « plus prenant » que FNAF: Security Breach. Le premier chapitre a toutefois été critiqué pour sa courte durée, estimée à environ 30 à 45 minutes."
        document.getElementById("p5").textContent = "Le chapitre 2 a reçu des critiques mitigées sur Steam. Son doublage et sa fin ont été salués, mais le jeu a aussi été critiqué pour ses nombreux bugs et problèmes de performances, notamment des problèmes audio, des plantages, des ralentissements et le fameux « Barry glitch »."
        document.getElementById("p6").textContent = "Le chapitre 3 a reçu des critiques globalement positives de la part de la communauté et des joueurs, qui ont salué son ambiance nettement plus sombre et horrifique ainsi que la qualité de son antagoniste, CatNap. Le jeu a toutefois été critiqué pour ses problèmes d’optimisation à sa sortie, ses temps de chargement jugés trop longs et plusieurs bugs de collision permettant de traverser le décor."
        document.getElementById("p7").textContent = "Le chapitre 4 a été accueilli avec enthousiasme pour l’enrichissement de l’histoire de l’usine Playtime Co. et la complexité renouvelée de ses énigmes. Les avis sur son niveau de difficulté sont toutefois partagés. Certains joueurs ont déploré des baisses de fréquence d’images (FPS) dans les grandes zones complexes, ainsi que des dysfonctionnements de l’intelligence artificielle des monstres lors des poursuites, notamment celle de Yarnaby."
        document.getElementById("p8").textContent = "Le chapitre 5 a reçu des avis très positifs pour sa conclusion palpitante et sa direction artistique ambitieuse, même si sa durée de vie a été jugée un peu trop courte. Il a également été critiqué pour des problèmes récurrents de synchronisation labiale dans les cinématiques, des bugs audio qui coupent les effets sonores et quelques plantages sur certaines configurations de PC."
        document.getElementById("a9").textContent = "Aide"
        document.getElementById("a4").textContent = "Chapitre 1 :"
        document.getElementById("a5").textContent = "Chapitre 2 :"
        document.getElementById("a6").textContent = "Chapitre 3 :"
        document.getElementById("a7").textContent = "Chapitre 4 :"
        document.getElementById("a8").textContent = "Chapitre 5 :"
        document.getElementById("p9").textContent = "Des débuts du jeu à aujourd’hui :"
        document.getElementById("a10").textContent = "← Retour à l’accueil"
    }
}
function langue_change2(){
    if (etat2==false){
        etat2=true;
        document.querySelector("#lg2 img").src = "image/toggle_on.png";
        document.getElementById("a11").textContent = "← Back to the main page"
        document.getElementById("a12").textContent = "Help"
        document.getElementById("h1").textContent = "Mob Games"
        document.getElementById("h2").textContent = "The studio behind the hit game Poppy Playtime"
        document.getElementById("h3").textContent = "Mob Entertainment’s second source of revenue"
        document.getElementById("h4").textContent = "Merchandise and non-video-game products"
        document.getElementById("h5").textContent = "What is merchandising?"
        document.getElementById("p10").textContent = "Mob Games, now known as Mob Entertainment, is an American video game development studio. Founded in 2015 by brothers Zachary and Seth Belanger, the company aims to create original games that combine storytelling, creativity and entertainment. The studio became particularly well known for Poppy Playtime, a horror and puzzle game released in October 2021. Players take on the role of a former employee who returns to an abandoned toy factory and discovers mysterious events and unsettling creatures. Huggy Wuggy quickly became one of the game’s most recognizable characters. After the first chapter’s success, Mob Games developed several more chapters, continuing the story and introducing new characters and mysteries. The game also became popular online, partly thanks to videos by content creators and gaming communities. The studio later changed its name to Mob Entertainment. Today, it is best known for the Poppy Playtime universe and continues to develop content for the franchise."
        document.getElementById("p12").textContent = "Merchandise refers to products such as clothing, accessories and collectibles created to represent a brand, artist or content creator. More than just promotional items, it can help diversify revenue, increase visibility and offer a community a tangible way to show its support."
    }
    else {
        etat2=false;
        document.querySelector("#lg2 img").src = "image/toggle_off.png";
        document.getElementById("a11").textContent = "← Retour à l’accueil"
        document.getElementById("a12").textContent = "Aide"
        document.getElementById("h1").textContent = "Mob Games"
        document.getElementById("h2").textContent = "Le studio à l’origine du jeu à succès Poppy Playtime :"
        document.getElementById("h3").textContent = "La deuxième source de revenus de Mob Entertainment"
        document.getElementById("h4").textContent = "Les produits dérivés et les produits hors jeux vidéo"
        document.getElementById("h5").textContent = "Qu’est-ce que le merchandising ?"
        document.getElementById("p10").textContent = "Mob Games, aujourd’hui appelé Mob Entertainment, est un studio américain de développement de jeux vidéo. L’entreprise a été fondée en 2015 par les frères Zachary et Seth Belanger, avec l’objectif de créer des jeux originaux mêlant narration, créativité et divertissement. Le studio s’est particulièrement fait connaître grâce à Poppy Playtime, un jeu vidéo d’horreur et de réflexion sorti en octobre 2021. Le joueur y incarne un ancien employé qui retourne dans une usine de jouets abandonnée, où il découvre des événements mystérieux et des créatures inquiétantes. Huggy Wuggy est rapidement devenu l’un des personnages les plus reconnaissables du jeu. Après le succès du premier chapitre, Mob Games a développé plusieurs autres chapitres de Poppy Playtime, poursuivant l’histoire et introduisant de nouveaux personnages et mystères. Le jeu a également connu un important succès sur Internet, notamment grâce aux vidéos de créateurs de contenu et aux communautés de joueurs. Au fil du temps, le studio a grandi et a changé de nom pour devenir Mob Entertainment. Aujourd’hui, l’entreprise est principalement connue pour l’univers de Poppy Playtime et continue de développer de nouveaux contenus autour de cette franchise."
        document.getElementById("p12").textContent = "Le merchandising désigne l’ensemble des produits dérivés — vêtements, accessoires ou objets de collection, par exemple — créés à l’effigie d’une marque, d’un artiste ou d’un créateur de contenu. Au-delà de leur rôle promotionnel, ces produits peuvent diversifier les revenus, accroître la visibilité et offrir à une communauté un symbole concret de son soutien."
    }
}
function langue_change3(){
    if (etat4==false){
        etat4=true;
        document.querySelector("#lg3 img").src = "image/toggle_on.png";
        document.getElementById("h7").textContent = "Collaborations with influencers"
        document.getElementById("h8").textContent = "Fan creations"
        document.getElementById("p14").textContent = "Poppy Playtime has a creator program called Partners in Crime, created by Mob Entertainment. It allows selected influencers and content creators to collaborate with the game team and, depending on the project, get early access to content. Creators can discover chapters or new features before release and make videos for their communities. These collaborations help promote the game, build anticipation for new releases and bring developers closer to fans."
        document.getElementById("p15").textContent = "Poppy Playtime fans contribute to the community by creating content inspired by the game. They make fan games, music, animations, drawings and videos about the characters and story. Some also develop their own theories or interpretations of the game’s universe. These creations allow the community to share its passion and keep the Poppy Playtime universe alive beyond the official games."
        document.getElementById("a13").textContent = "← Back to the main page"
        document.getElementById("a14").textContent = "Poppy Playtime, Chapter 1 VR"
        document.getElementById("a15").textContent = "Poppy Playtime, Chapter 2 2D"
        document.getElementById("a16").textContent = "Fan-made Chapter 6"
        document.getElementById("a17").textContent = "Help"
    }
    else {
        etat4=false;
        document.querySelector("#lg3 img").src = "image/toggle_off.png";
        document.getElementById("h7").textContent = "Les collaborations avec des influenceurs"
        document.getElementById("h8").textContent = "Les créations de fans"
        document.getElementById("p14").textContent = "Poppy Playtime possède un programme de créateurs appelé Partners in Crime, créé par Mob Entertainment. Il permet à certains influenceurs et créateurs de contenu de collaborer avec l’équipe du jeu et, selon les projets, d’accéder à du contenu en avant-première. Les créateurs peuvent ainsi découvrir certains chapitres ou nouveautés avant leur sortie et réaliser des vidéos pour leur communauté. Ces collaborations contribuent à faire connaître le jeu, à susciter l’attente autour des nouvelles sorties et à rapprocher les développeurs des fans."
        document.getElementById("p15").textContent = "Les fans de Poppy Playtime contribuent activement à la communauté en créant des contenus inspirés du jeu. Ils réalisent notamment des jeux de fans, des musiques, des animations, des dessins et des vidéos autour des personnages et de l’histoire. Certains élaborent aussi leurs propres théories ou interprétations de l’univers du jeu. Ces créations permettent à la communauté de partager sa passion et de faire vivre l’univers de Poppy Playtime en dehors des jeux officiels."
        document.getElementById("a13").textContent = "← Retour à l’accueil"
        document.getElementById("a14").textContent = "Poppy Playtime, chapitre 1 en réalité virtuelle"
        document.getElementById("a15").textContent = "Poppy Playtime, chapitre 2 en 2D"
        document.getElementById("a16").textContent = "Création de fans : chapitre 6"
        document.getElementById("a17").textContent = "Aide"
    }
}
function langue_change4(){
    if (etat4==false){
        etat4=true;
        document.querySelector("#lg4 img").src = "image/toggle_on.png";
        document.getElementById("h6").textContent = "Help page"
        document.getElementById("p13").textContent = "The site is designed to be simple and easy to navigate, with a dark theme, rounded corners and white text for readability. Important elements and section headings are underlined to help you find your way around. Clickable elements, such as links to other pages or external sites, appear in bold red. When you hover over one of these links, its color becomes lighter to show that it is clickable. At the bottom of each page, you can find contact information and a link to the help page. To try out a link, click the one below."
    }
    else {
        etat4=false;
        document.querySelector("#lg4 img").src = "image/toggle_off.png";
        document.getElementById("h6").textContent = "Page d’aide :"
        document.getElementById("p13").textContent = "Le site est conçu pour être simple et agréable à parcourir, grâce à un thème sombre aux coins arrondis et à du texte blanc facile à lire. Pour vous repérer rapidement, les éléments importants et les titres des sections sont soulignés. Les éléments cliquables, comme les liens vers d’autres pages ou vers des sites externes, apparaissent en rouge vif et en gras. Lorsque vous passez la souris sur l’un de ces liens, sa couleur s’éclaircit pour indiquer qu’il est cliquable. En bas de page, vous trouverez un espace pour contacter l’auteur ou accéder à la page d’aide. Pour découvrir comment fonctionnent les liens, vous pouvez essayer celui juste en dessous."
    }
}
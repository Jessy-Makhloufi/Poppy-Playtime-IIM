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
            messageFr = `Attaque de ${act1.nom} esquivée par ${act2.nom}`;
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
        document.getElementById("a").textContent = "From beginnings to games to today :";
        document.getElementById("a1").textContent = "Mob Games Who are they ?";
        document.getElementById("a2").textContent = "Music, Partnerships, and Fan-Made :";
        document.getElementById("a3").textContent = "Help";
        document.getElementById("boutton1").textContent = "Main page";
        document.getElementById("boutton2").textContent = "Cards page";
        p.textContent="Poppy Playtime, developed by Mob Entertainment was an independent survival horror game. Then the student, it’s better and now we can consider their game as triple A."
        p1.textContent="The idea for Poppy Playtime was originally conceived by game director Isaac Christopherson,declaring that people called most indie horror games 'Walking Simulators', giving MOB Games the idea to create something with gameplay that doesn’t seem so banal, while remaining exciting, terrifying and unique."
        p2.textContent="Mob Games was founded in 2015 by Seth and Zach Belanger as EnchantedMob,quickly building a community of fans. They then decided to take it to the next leveland to open an office in Saint-Louis, Missouri, in the United States.Zach and Micah Preciadofrom ZAMination joined them as creative directors. Other animators alsojoined the company to help realize Seth and Zach’s vision.Later the company changed its name to Mob Entertainment, marking the beginning of a new era."
        p3.textContent="Poppy Playtime is a horror game that has created a large community of fans. The franchise notably collaborated with influencers.and artists like CG5, who made music inspired by his universe, such as Sleep Well for chapter 3 and Wrong Side Out for chapter 5.On their side, fans also create their own songs, animations, videos and theories around the characters and the story.This shows that Poppy Playtime brings together a community that actively participates in bringing the game’s universe to life."
    }
    else{
        document.querySelector("#lg img").src = "image/toggle_off.png";
        etat=false;
        document.getElementById("a").textContent = "Des début à du jeux à aujourd'hui :";
        document.getElementById("a1").textContent = "Mob Games Qui sont-il ?";
        document.getElementById("a2").textContent = "Les Musique, les Partenariat et les Fan-Made :";
        document.getElementById("a3").textContent = "Aide";
        document.getElementById("boutton1").textContent = "Page principale";
        document.getElementById("boutton2").textContent = "Page des Cartes";
        p.textContent="Poppy Playtime, développer par Mob Entertainment était un jeu indépendant de type survival horror. Puis le studiois c'est dévellopper et aujoud'hui on peut considérer leur jeu comme des triple A"
        p1.textContent="L'idée de Poppy Playtime a été imaginée à l'origine par le directeur du jeu Isaac Christopherson,déclarant que les gens appelaient la plupart des jeux d'horreur indépendants 'Walking Simulator', donnant à MOB Games l'idée de créer quelque chose avec un gameplay qui ne semble pas si banal,tout en restant excitant, terrifiant et unique."
        p2.textContent="Mob Games a été fondée en 2015 par Seth et Zach Belanger sous le nom d'EnchantedMob,se constituant rapidement une communauté de fans. Ils ont ensuite décidé de passer à l'étape supérieureet d'ouvrir un bureau à Saint-Louis,dans le Missouri, aux États-Unis.Zach et Micah Preciadode ZAMination les ont rejoints en tant que directeurs créatifs. D'autres animateurs ont égalementintégré l'entreprise pour contribuer à concrétiser la vision de Seth et Zach.Plus tard, la société a changé de nom pour devenir Mob Entertainment, marquant ainsi le début d'une nouvelle ère."
        p3.textContent="Poppy Playtime est un jeu d’horreur qui a créé une grande communauté de fans. La licence a notamment collaboré avec des influenceurs et des artistes comme CG5, qui a réalisé des musiques inspirées de son univers, comme Sleep Well pour le chapitre 3 et Wrong Side Out pour le chapitre 5.De leur côté, les fans créent aussi leurs propres chansons, animations, vidéos et théories autour des personnages et de l’histoire.Cela montre que Poppy Playtime rassemble une communauté qui participe activement à faire vivre l’univers du jeu."
    }
    actualiserLangueCombat();
}
function langue_change1(){
    if (etat1==false){
        etat1=true;
        document.querySelector("#lg1 img").src = "image/toggle_on.png";
        document.getElementById("p4").textContent = "Poppy Playtime was well received during its initial release in 2021, with praise for its atmosphere, story and character design, as well as being compared to the Five Nights at Freddy’s franchise, with Austin Geiger 'Screen Rant' calling Poppy Playtime 'more engaging'. that FNAF Security Breach. However, the first chapter was criticized for its short duration, claiming to last about 30-45 minutes."
        document.getElementById("p5").textContent = "Chapter 2 received mixed reviews on Steam, receiving praise for its dubbing and ending, but also being criticized for its number of bugs and performance issues including audio glitches, crashes, lags and the so-called 'Barry glitch'."
        document.getElementById("p6").textContent = "Chapter 3 received generally positive reviews from the community and players, praising its markedly darker and more horrific atmosphere as well as the quality of its antagonist, CatNap. However, the game was also pointed out for optimization issues at the time of its release, loading times deemed too long and several collision bugs crossing the background."
        document.getElementById("p7").textContent = "Chapter 4 was greeted with enthusiasm for the major expansion of Usine Playtime Co.’s lore and the renewed complexity of its puzzles, while receiving mixed feedback on how to handle its difficulty. Some players have lamented decreases in frame refresh rates (FPS) in large complex areas and regular malfunctions in the behavior of monsters' artificial intelligence during chase phases like that of 'Yarnaby'."
        document.getElementById("p8").textContent = "Chapter 5 received very good reviews for its thrilling conclusion and ambitious artistic direction, while receiving negative comments about its estimated life span being a bit too short. It has also been criticized for the recurring presence of lip synchronization issues during cutscenes, audio bugs cutting out sound effects, and some unexpected crashes on certain PC configurations."
        document.getElementById("a9").textContent = "help"
        document.getElementById("a4").textContent = "Chapter 1 :"
        document.getElementById("a5").textContent = "Chapter 2 :"
        document.getElementById("a6").textContent = "Chapter 3 :"
        document.getElementById("a7").textContent = "Chapter 4 :"
        document.getElementById("a8").textContent = "Chapter 5 :"
        document.getElementById("p9").textContent = "From beginnings to games to today :"
        document.getElementById("a10").textContent = "← back to the main page"
    }
    else {
        etat1=false;
        document.querySelector("#lg1 img").src = "image/toggle_off.png";
        document.getElementById("p4").textContent = "Poppy Playtime a été bien accueilli lors de sa sortie initiale en 2021, avec des éloges pour son atmosphère, son histoire et la conception de ses personnages, en plus d'être comparé à la franchise Five Nights at Freddy's, avec Austin Geiger 'Screen Rant' qualifiant Poppy Playtime de 'plus engageant' que FNAF Security Breach. Cependant, le premier chapitre a été critiqué pour sa courte durée, prétendant durer environ 30 à 45 minutes."
        document.getElementById("p5").textContent = "Le chapitre 2 a reçu des critiques mitigées sur Steam, recevant des éloges pour son doublage et sa fin, mais également critiqué pour son nombre de bugs et de problèmes de performances, notamment des problèmes audio, des plantages, des décalages et le soi-disant 'Barry glitch'."
        document.getElementById("p6").textContent = "Le chapitre 3 a reçu des critiques globalement positives de la part de la communauté et des joueurs, saluant son ambiance nettement plus sombre et horrifique ainsi que la qualité de son antagoniste, CatNap. Cependant, le jeu a également été pointé du doigt pour des problèmes d'optimisation au moment de sa sortie, des temps de chargement jugés trop longs et plusieurs bugs de collision traversant le décor."
        document.getElementById("p7").textContent = "Le chapitre 4 a été accueilli avec enthousiasme pour l'expansion majeure du lore de Usine Playtime Co. et la complexité renouvelée de ses énigmes, tout en essuyant des retours mitigés sur la gestion de sa difficulté. Certains joueurs ont déploré des baisses de taux rafraîchissement d'images (FPS) dans les grandes zones complexes et des dysfonctionnements réguliers dans le comportement de l'intelligence artificielle des monstres lors des phases de course-poursuite comme celle de 'Yarnaby'."
        document.getElementById("p8").textContent = "Le chapitre 5 a suscité de très bonnes évaluations pour sa conclusion palpitante et sa direction artistique ambitieuse, tout en essuyant des remarques négatives sur sa durée de vie estimée un peu trop courte. Il a en outre été critiqué pour la présence récurrente de soucis de synchronisation labiale durant les cinématiques, de bugs audio coupant les effets sonores et de quelques plantages intempestifs sur certaines configurations PC."
        document.getElementById("a9").textContent = "Aide"
        document.getElementById("a4").textContent = "Chapitre 1 :"
        document.getElementById("a5").textContent = "Chapitre 2 :"
        document.getElementById("a6").textContent = "Chapitre 3 :"
        document.getElementById("a7").textContent = "Chapitre 4 :"
        document.getElementById("a8").textContent = "Chapitre 5 :"
        document.getElementById("p9").textContent = "Des début à du jeux à aujourd'hui :"
        document.getElementById("a10").textContent = "← retour à l'accueil"
    }
}
function langue_change2(){
    if (etat2==false){
        etat2=true;
        document.querySelector("#lg2 img").src = "image/toggle_on.png";
        document.getElementById("a11").textContent = "← back to the main page"
        document.getElementById("a12").textContent = "help"
        document.getElementById("h1").textContent = "Mob Games"
        document.getElementById("h2").textContent = "The development studio at the successful game Poppy Playtime :"
        document.getElementById("h3").textContent = "The second source of revenue for Mob Entertainment"
        document.getElementById("h4").textContent = "Merchandise and products outside video games"
        document.getElementById("h5").textContent = "What is merch ?"
        document.getElementById("p10").textContent = "Mob Games, now called Mob Entertainment, is an American video game development studio. The company was founded in 2015 by brothers Zachary and Seth Belanger, with the goal of creating original games combining storytelling, creativity and entertainment. The studio became particularly well known thanks to Poppy Playtime, a horror and puzzle video game released in October 2021. The player plays a former employee who returns to an abandoned toy factory, where he discovers mysterious events and disturbing creatures. Huggy Wuggy’s character quickly became one of the most recognizable symbols in the game. After the success of the first chapter, Mob Games developed several other chapters of Poppy Playtime, allowing to continue the story and introduce new characters and mysteries. The game has also been a major success on the Internet, thanks to the videos of many content creators and player communities. Over time, the studio grew and changed its name to Mob Entertainment. Today, the company is mainly known for the world of Poppy Playtime and continues to develop new content around this franchise. Mob Entertainment has thus become a major studio in the independent horror game field."
        document.getElementById("p12").textContent = "« Merch » (or merchandising) refers to all derived products - such as clothing, accessories or collectibles - created in the image of a brand, an artist or a content creator. Much more than just promotional items, merch is a powerful communication tool that allows you to diversify your income, boost your visibility and, above all, offer your community a concrete symbol of belonging and support."
    }
    else {
        etat2=false;
        document.querySelector("#lg2 img").src = "image/toggle_off.png";
        document.getElementById("a11").textContent = "← retour à l'accueil"
        document.getElementById("a12").textContent = "aide"
        document.getElementById("h1").textContent = "Mob Games"
        document.getElementById("h2").textContent = "Le studio de développement au jeux à succès Poppy Playtime :"
        document.getElementById("h3").textContent = "La Deuxième source de revenus de Mob Entertainment"
        document.getElementById("h4").textContent = "Les merch et produits hors jeux vidéo"
        document.getElementById("h5").textContent = "Qu'est-ce que le merch ?"
        document.getElementById("p10").textContent = "Mob Games, aujourd’hui appelé Mob Entertainment, est un studio américain de développement de jeux vidéo. L’entreprise a été fondée en 2015 par les frères Zachary et Seth Belanger, avec l’objectif de créer des jeux originaux mêlant narration, créativité et divertissement. Le studio s’est particulièrement fait connaître grâce à Poppy Playtime, un jeu vidéo d’horreur et de réflexion sorti en octobre 2021. Le joueur y incarne un ancien employé qui retourne dans une usine de jouets abandonnée, où il découvre des événements mystérieux et des créatures inquiétantes. Le personnage de Huggy Wuggy est rapidement devenu l’un des symboles les plus reconnaissables du jeu. Après le succès du premier chapitre, Mob Games a développé plusieurs autres chapitres de Poppy Playtime, permettant de continuer l’histoire et d’introduire de nouveaux personnages et mystères. Le jeu a également connu un important succès sur Internet, notamment grâce aux vidéos de nombreux créateurs de contenu et aux communautés de joueurs. Au fil du temps, le studio a grandi et a changé de nom pour devenir Mob Entertainment. Aujourd’hui, l’entreprise est principalement connue pour l’univers de Poppy Playtime et continue de développer de nouveaux contenus autour de cette franchise. Mob Entertainment est ainsi devenu un studio important dans le domaine des jeux d’horreur indépendants."
        document.getElementById("p12").textContent = "Le « Merch » (ou merchandising) désigne l'ensemble des produits dérivés — comme des vêtements, des accessoires ou des objets de collection — créés à l’effigie d’une marque, d’un artiste ou d'un créateur de contenu. Bien plus que de simples objets promotionnels, le merch est un puissant outil de communication qui permet de diversifier ses revenus, de booster sa visibilité et, surtout, d'offrir à sa communauté un symbole concret d'appartenance et de soutien."
    }
}
function langue_change3(){
    if (etat4==false){
        etat4=true;
        document.querySelector("#lg3 img").src = "image/toggle_on.png";
        document.getElementById("h7").textContent = "Collaboration between influencers"
        document.getElementById("h8").textContent = "Fans-Mades"
        document.getElementById("p14").textContent = "Poppy Playtime has a creators program called Partners in Crime, created by Mob Entertainment. It allows certain influencers and content creators to collaborate with the game team and, depending on the project, to have access to content in advance. Creators can then discover some chapters or new features before their release and make videos for their community. This collaboration allows to make the game known, to create anticipation around new releases and to bring the developers closer to the fans."
        document.getElementById("p15").textContent = "Poppy Playtime fans participate a lot in the community by creating their own content inspired by the game. They create fan games, music, animations, drawings and videos around the characters and the story. Some fans even create their own theories or interpretations of the game’s universe. These creations allow the community to share its passion and bring the world of Poppy Playtime to life outside the official games."
        document.getElementById("a13").textContent = "← back to the main page"
        document.getElementById("a14").textContent = "Poppy Playtime Chapter 1 VR"
        document.getElementById("a15").textContent = "Poppy Playtime Chapter 2 2D"
        document.getElementById("a16").textContent = "Fan Made du Chapter 6"
        document.getElementById("a17").textContent = "help"    
    }
    else {
        etat4=false;
        document.querySelector("#lg3 img").src = "image/toggle_off.png";
        document.getElementById("h7").textContent = "Les Collaboration entre influenceur"
        document.getElementById("h8").textContent = "Les Fans-Made"
        document.getElementById("p14").textContent = "Poppy Playtime possède un programme de créateurs appelé Partners in Crime, créé par Mob Entertainment. Il permet à certains influenceurs et créateurs de contenu de collaborer avec l’équipe du jeu et d’avoir, selon les projets, accès à du contenu en avance. Les créateurs peuvent alors découvrir certains chapitres ou nouveautés avant leur sortie et réaliser des vidéos pour leur communauté. Cette collaboration permet donc de faire connaître le jeu, de créer de l’attente autour des nouvelles sorties et de rapprocher les développeurs des fans."
        document.getElementById("p15").textContent = "Les fans de Poppy Playtime participent beaucoup à la communauté en créant leurs propres contenus inspirés du jeu. Ils réalisent notamment des fan games, des musiques, des animations, des dessins et des vidéos autour des personnages et de l’histoire. Certains fans créent même leurs propres théories ou interprétations de l’univers du jeu. Ces créations permettent à la communauté de partager sa passion et de faire vivre l’univers de Poppy Playtime en dehors des jeux officiels."
        document.getElementById("a13").textContent = "← retour à l'accueil"
        document.getElementById("a14").textContent = "Poppy Playtime chapitre 1 VR"
        document.getElementById("a15").textContent = "Poppy Playtime chapitre 2 2D"
        document.getElementById("a16").textContent = "Fan Made du Chapitre 6"
        document.getElementById("a17").textContent = "aide"    
    }
}
function langue_change4(){
    if (etat4==false){
        etat4=true;
        document.querySelector("#lg4 img").src = "image/toggle_on.png";
        document.getElementById("h6").textContent = "Help page:"
        document.getElementById("p13").textContent = "The site is designed to be simple and pleasant to navigate thanks to a dark theme with rounded corners and written texts in white for easy reading. To quickly find your way, the important elements and section titles are underlined, while all clickable elements like Links that take you to another page or external site appear bright red and bold. As soon as you hover your mouse over one of these red links, its color becomes a little lighter to indicate that you can click on it. Finally, you will always find at the bottom of the page a practical space to contact the author or go directly to the help page. Finally, to know how to use its links you can try the one just below."
    }
    else {
        etat4=false;
        document.querySelector("#lg4 img").src = "image/toggle_off.png";
        document.getElementById("h6").textContent = "page d'aide :"
        document.getElementById("p13").textContent = "Le site est conçu pour être simple et agréable à naviguer grâce à un thème sombre aux coins arrondis et à des textes écrits en blanc pour une lecture facile. Pour vous repérer rapidement, les éléments importants et les titres de sections sont soulignés, tandis que tous les éléments cliquables comme les liens qui vous emmènent vers une autre page ou vers un site externe apparaissent en rouge vif et en gras. Dès que vous passez votre souris sur l'un de ces liens rouges, sa couleur devient un peu plus claire pour vous indiquer que vous pouvez cliquer dessus. Enfin, vous trouverez toujours en bas de page un espace pratique pour contacter l'auteur ou accéder directement à la page d'aide. Enfin, pour savoir comment utiliser ses lien vous pouver essayer celui juste en dessous."
    }
}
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
let p1=null;
let p2=null;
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
    if (!p1 || !p2) {
        document.querySelector("#m3").textContent = "Choisis les deux personnages avant de lancer le combat.";
        return;
    }
    const file=ordre(p1,p2);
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
    const vie1=document.querySelector("#m1");
    const vie2=document.querySelector("#m2");
    const info=document.querySelector("#m3");
    vie1.textContent = " PV : "+p1.pv;
    vie2.textContent = " PV : "+p2.pv;
    info.textContent = "Le combat commence";

    while(file.taille() === 2){
        const act1=file.retirer();
        const act2=file.retirer();
        let message;

        if(Math.random() >= 0.7){
            message="Attaque de "+act1.nom+" esquivée par "+act2.nom;
        }
        else{
            const degats=Math.max(0, act1.attack-act2.defense);
            act2.pv -= degats;
            if (act2.pv<=0){
                act2.pv=0
            }
            message=act1.nom+" attaque "+act2.nom+" et inflige "+degats+" dégâts";
        }

        vie1.textContent = "PV : "+p1.pv;
        vie2.textContent = "PV : "+p2.pv;
        info.textContent = message;

        if(act2.pv <= 0){
            info.textContent = act1.nom+" a gagné !";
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
    p1 = null;
    p2 = null;

    document.querySelectorAll("#combat img.gauche, #combat img.droite").forEach(image => image.remove());

    ["b1", "b2", "b3"].forEach(id => {
        document.getElementById(id).style.visibility = "visible";
    });
    ["b4", "b5", "b6"].forEach(id => {
        document.getElementById(id).style.visibility = "hidden";
    });

    document.getElementById("pv").style.visibility = "hidden";
    document.getElementById("rejouer").style.visibility = "hidden";
    document.getElementById("m1").textContent = "PV :";
    document.getElementById("m2").textContent = "PV :";
    document.getElementById("m3").textContent = "Choisis deux personnages";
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
    p1=choix1(true,false,false);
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
    p1=choix1(false,true,false);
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
    p1=choix1(false,false,true);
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
    p2=choix2(true,false,false);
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
    p2=choix2(false,true,false);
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
    p2=choix2(false,false,true);
}
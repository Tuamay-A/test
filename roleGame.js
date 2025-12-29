console.log("Welcome to JS");
let xp = 0;
let health = 50;
let gold = 100;
let currentWeaponIndex = 0;
let fighting;
let monesterHealth;
let inventory = ["stick"];
const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const goldText = document.querySelector("#goldText");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");

// const cat = {
//     name: "Whiskers",
//     "Number of legs": 4
// }
// console.log(cat);
// console.log(cat.name);//using dot notation
// console.log(cat["Number of legs"]);//using braket notation

const weapons = [
    { name: 'stick', power: 5 },
    { name: 'dagger', power: 30 },
    { name: 'claw hammer', power: 50 },
    { name: 'sword', power: 100 }
];

const monsters = [
    {name: "slime", level: 2, health: 15 },
    { name: "fanged beast", level: 8, health: 60 },
    { name: "dragon", level: 20, health: 30 }
]

const locations = [
    {
        name: "town square",
        "button text": ["Go to store","Go to cave","Fight dragon"],
        "button functions": [goStore, goCave, fightDragon],
        text: "You are in the town square. You see a sign that says \"Store\"."
    },
    {
        name: "store",
        "button text": ["Buy 10 health(10 gold)","Buy weapon (30 gold)","go to town"],
        "button functions": [buyHealth, buyWeapon, goTown],
        text: "You enter the Store"
    },
    {
        name: "cave",
        "button text": ["Fight slime","Fight finged beast","go to town"],
        "button functions": [fightSlime, fightBeast, goTown],
        text: "You enter the store. there are some monsters"
    },
    {
        name: "fight",
        "button text": ["attack", "dodge", "Run"],
        "button functions": [attack, dodge, goTown],
        text: "You are fighting a monster."
    },
    {
        name: "kill monster",
        "button text": ["Go to town square","Go to town square","Go to town square"],
        "button functions": [goTown, goTown, goTown],
        text: "The monster screams \"Arg!\" as it dies. You gain experience points and find gold."
    },
    {
        name: "lose",
        "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
        "button functions": [restart, restart, restart],
        text: "You die. &#x2620;"
  },
    {
        name: "win",
        "button text": ["REPLAY?", "REPLAY?", "REPLAY?"],
        "button functions": [restart, restart, restart],
        text: "You defeat the dragon! YOU WIN THE GAME! &#x1F389;"
  }
];


//intialize buttons
button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

function update(location){
    button1.innerText = location["button text"][0];
    button2.innerText = location["button text"][1];
    button3.innerText = location["button text"][2];

    button1.onclick = location["button functions"][0];
    button2.onclick = location["button functions"][1];
    button3.onclick = location["button functions"][2];

    text.innerText = location.text;
}


function goTown(){
    update(locations[0]);//function call
}
function goStore (){
    update(locations[1]);//function call
}
function goCave () {
    update(locations[2]);
}


function goFight(){
    update(locations[3]);
    monesterHealth = monsters[fighting].health;
    monsterStats.style.display = 'block';
    monsterName.innerText = monsters[fighting].name;
    monsterHealthText.innerText = monesterHealth;
}
function fightSlime(){
    fighting = 0;
    goFight();
}
function fightBeast(){
    fighting = 1;
    goFight();
}
function fightDragon () {
    fighting = 2;
    goFight();
}



function attack(){
    text.innerText = "The attack " + monsters[fighting].name + "."
    text.innerText += "You attacks it " + weapons[currentWeaponIndex].name;
    health -= monsters[fighting].level;
    monesterHealth -= monsters[fighting].level + Math.floor(Math.random()*xp) + 1;
    healthText.innerText = health;
    monsterHealthText.innerText = monesterHealth;
    if(health <= 0){
        lose();
    }else if(monesterHealth <= 0){
        if(fighting === 2){
            winGame();
        }else{
            defeatMonster();
        }  
    }
}
function dodge(){
    text.innerText = "You dodge the attack from the " + monsters[fighting].name;
}

function defeatMonster(){
    gold += Math.floor(monsters[fighting].level * 6.7);
    xp += monsters[fighting].level;
    goldText.innerText = gold;
    xpText.innerText = xp;
    update(locations[4]);
}
function lose(){
    update(locations[5]);
}

function winGame(){
    update(locations[6]);
}

function restart(){
    xp = 0;
    health = 50;
    gold = 100;
    currentWeaponIndex = 0;
    inventory = ["stick"];
    xpText.innerText = xp;
    healthText.innerText = health;
    goldText.innerText = gold;
    goTown();
}

function buyHealth(){
    if(gold >= 10){
    gold -= 10;
    health += 10;
    goldText.innerText = gold;
    healthText.innerText = health;
}else{
    text.innerText = "You have not enough gold to buy a health.";
}
}

function buyWeapon(){
    if(currentWeaponIndex < weapons.length - 1 ){
    if(gold >= 30){
        gold -= 30;
        currentWeaponIndex++;
        goldText.innerText = gold;
        let newWeapon = weapons[currentWeaponIndex].name;  
        text.innerText = "You have a " + newWeapon + "."
        inventory.push(newWeapon);
        text.innerText += " In your inventory you have: " + inventory;
    }else{
        text.innerText = "You do not have enough gold to buy weapon.";
    }
} else{
    text.innerText = "You already have the most powerful weapon!";
    button2.innerText = "Sell weapon for 15 gold";
    button2.onclick = sellWeapon;
}
}

function sellWeapon(){
    if(inventory.length > 1){
        gold += 15;
        goldText.innerText = gold;
        let currentWeapon = inventory.shift();
        text.innerText = "You sold a " + currentWeapon + "."
        text.innerText += " In your inventory you have a " + inventory;
    }else{
        text.innerText = " Don't sell your only weapon!";
    }
}




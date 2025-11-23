let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let monsterHealth;
let inventory = ["stick"];

const button1 = document.querySelector("#button1");
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterNameText = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");
const inventoryDisplay = document.querySelector("#inventoryDisplay");

const weapons = [
  { name: "stick", power: 5 },
  { name: "dagger", power: 30 },
  { name: "claw hammer", power: 50 },
  { name: "sword", power: 100 }
];

const monsters = [
  { name: "slime", level: 2, health: 15 },
  { name: "fanged beast", level: 8, health: 60 },
  { name: "dragon", level: 20, health: 300 }
];

const locations = [
  {
    name: "town square",
    "button text": ["Go to Store", "Go to Cave", "Fight Dragon"],
    "button functions": [goStore, goCave, fightDragon],
    "button classes": ["", "", "special-btn"],
    text: '🏰 You are in the town square. The marketplace bustles with activity. A weathered sign points toward the store. In the distance, you can see the dark cave entrance and hear the dragon\'s roar echoing from the mountains.'
  },
  {
    name: "store",
    "button text": ["Buy 10 Health (10 Gold)", "Buy Weapon (30 Gold)", "Go to Town Square"],
    "button functions": [buyHealth, buyWeapon, goTown],
    "button classes": ["", "", ""],
    text: "🏪 Welcome to the store! The merchant greets you with a knowing smile. \"Looking to prepare for battle, eh? I have just what you need.\""
  },
  {
    name: "cave",
    "button text": ["Fight Slime", "Fight Fanged Beast", "Go to Town Square"],
    "button functions": [fightSlime, fightBeast, goTown],
    "button classes": ["attack-btn", "attack-btn", ""],
    text: "🕳️ You enter the dark cave. Water drips from stalactites above. You hear strange sounds echoing through the chambers. Danger lurks in every shadow."
  },
  {
    name: "fight",
    "button text": ["Attack", "Dodge", "Run"],
    "button functions": [attack, dodge, goTown],
    "button classes": ["attack-btn", "", ""],
    text: "⚔️ You are facing a fearsome monster! Your heart pounds as you prepare for battle."
  },
  {
    name: "kill monster",
    "button text": ["Go to Town Square", "Go to Town Square", "Secret Game"],
    "button functions": [goTown, goTown, easterEgg],
    "button classes": ["", "", "special-btn"],
    text: "🎉 The monster lets out a final roar and collapses! You gain experience and find gold coins scattered on the ground. Victory is yours!"
  },
  {
    name: "lose",
    "button text": ["Restart Game", "Restart Game", "Restart Game"],
    "button functions": [restart, restart, restart],
    "button classes": ["", "", ""],
    text: "💀 Your vision fades to black... You have fallen in battle. Your legend ends here... or does it? ☠️"
  },
  {
    name: "win",
    "button text": ["Play Again", "Play Again", "Play Again"],
    "button functions": [restart, restart, restart],
    "button classes": ["special-btn", "special-btn", "special-btn"],
    text: "🐉 The mighty dragon crashes to the ground, defeated! The people of the town are free! You are hailed as a legendary hero! 🎊 YOU WIN! 🎉"
  },
  {
    name: "easter egg",
    "button text": ["Pick 2", "Pick 8", "Go to Town Square"],
    "button functions": [pickTwo, pickEight, goTown],
    "button classes": ["special-btn", "special-btn", ""],
    text: "🎲 You discover a mysterious game of chance! Pick a number (2 or 8). Ten random numbers between 0-10 will be drawn. If your number appears, you win 20 gold! If not, you lose 10 health. Feeling lucky?"
  }
];

button1.onclick = goStore;
button2.onclick = goCave;
button3.onclick = fightDragon;

function updateInventoryDisplay() {
  inventoryDisplay.innerHTML = inventory
    .map(item => `<div class="item">${item}</div>`)
    .join('');
}

function update(location) {
  monsterStats.style.display = "none";
  button1.innerText = location["button text"][0];
  button2.innerText = location["button text"][1];
  button3.innerText = location["button text"][2];
  button1.onclick = location["button functions"][0];
  button2.onclick = location["button functions"][1];
  button3.onclick = location["button functions"][2];

  button1.className = location["button classes"][0];
  button2.className = location["button classes"][1];
  button3.className = location["button classes"][2];

  text.innerText = location.text;
}

function goTown() {
  update(locations[0]);
}

function goStore() {
  update(locations[1]);
}

function goCave() {
  update(locations[2]);
}

function buyHealth() {
  if (gold >= 10) {
    gold -= 10;
    health += 10;
    goldText.innerText = gold;
    healthText.innerText = health;
    text.innerText = "✨ You drink a healing potion. You feel refreshed! (+10 Health)";
  } else {
    text.innerText = "❌ You don't have enough gold to buy health potions.";
  }
}

function buyWeapon() {
  if (currentWeapon < weapons.length - 1) {
    if (gold >= 30) {
      gold -= 30;
      currentWeapon++;
      goldText.innerText = gold;
      let newWeapon = weapons[currentWeapon].name;
      text.innerText = "⚔️ You acquired a " + newWeapon + "! ";
      inventory.push(newWeapon);
      text.innerText += "Your inventory: " + inventory.join(", ");
      updateInventoryDisplay();
    } else {
      text.innerText = "❌ You need 30 gold to purchase a weapon.";
    }
  } else {
    text.innerText = "✨ You already wield the most powerful weapon in the land!";
    button2.innerText = "Sell Weapon (15 Gold)";
    button2.onclick = sellWeapon;
  }
}

function sellWeapon() {
  if (inventory.length > 1) {
    gold += 15;
    goldText.innerText = gold;
    let soldWeapon = inventory.shift();
    text.innerText = "💰 You sold your " + soldWeapon + " for 15 gold. Current inventory: " + inventory.join(", ");
    updateInventoryDisplay();
  } else {
    text.innerText = "⚠️ You can't sell your only weapon! You'd be defenseless!";
  }
}

function fightSlime() {
  fighting = 0;
  goFight();
}

function fightBeast() {
  fighting = 1;
  goFight();
}

function fightDragon() {
  fighting = 2;
  goFight();
}

function goFight() {
  update(locations[3]);
  monsterHealth = monsters[fighting].health;
  monsterStats.style.display = "block";
  monsterNameText.innerText = monsters[fighting].name.toUpperCase();
  monsterHealthText.innerText = monsterHealth;
}

function attack() {
  text.innerText = "⚔️ The " + monsters[fighting].name + " attacks!\n";
  text.innerText += "You strike back with your " + weapons[currentWeapon].name + "!\n\n";

  if (isMonsterHit()) {
    health -= getMonsterAttackValue(monsters[fighting].level);
  } else {
    text.innerText += "💨 You miss your attack!\n";
  }

  monsterHealth -= weapons[currentWeapon].power + Math.floor(Math.random() * xp) + 1;
  healthText.innerText = health;
  monsterHealthText.innerText = monsterHealth;

  if (health <= 0) {
    lose();
  } else if (monsterHealth <= 0) {
    fighting === 2 ? winGame() : defeatMonster();
  }

  if (Math.random() <= 0.1 && inventory.length !== 1) {
    text.innerText += "\n⚠️ Your " + inventory.pop() + " breaks from the intense battle!";
    currentWeapon--;
    updateInventoryDisplay();
  }
}

function getMonsterAttackValue(level) {
  let hit = level * 5 - Math.floor(Math.random() * xp);
  return Math.max(hit, 0);
}

function isMonsterHit() {
  return Math.random() > 0.2 || health < 20;
}

function dodge() {
  text.innerText = "💨 You skillfully dodge the " + monsters[fighting].name + "'s attack! Quick reflexes save you from harm!";
}

function lose() {
  update(locations[5]);
}

function winGame() {
  update(locations[6]);
}

function defeatMonster() {
  gold += Math.floor(monsters[fighting].level * 6.7);
  xp += monsters[fighting].level;
  goldText.innerText = gold;
  xpText.innerText = xp;
  update(locations[4]);
}

function restart() {
  xp = 0;
  health = 100;
  gold = 50;
  currentWeapon = 0;
  inventory = ["stick"];
  goldText.innerText = gold;
  healthText.innerText = health;
  xpText.innerText = xp;
  updateInventoryDisplay();
  goTown();
}

function easterEgg() {
  update(locations[7]);
}

function pickTwo() {
  pick(2);
}

function pickEight() {
  pick(8);
}

function pick(guess) {
  let numbers = [];
  while (numbers.length < 10) {
    numbers.push(Math.floor(Math.random() * 11));
  }

  text.innerText = "🎲 You picked " + guess + "!\n\nRandom numbers drawn:\n";
  text.innerText += numbers.join(", ") + "\n\n";

  if (numbers.indexOf(guess) !== -1) {
    text.innerText += "🎉 WINNER! You found your number! +20 Gold!";
    gold += 20;
    goldText.innerText = gold;
  } else {
    text.innerText += "❌ Bad luck! Your number wasn't drawn. -10 Health!";
    health -= 10;
    healthText.innerText = health;
    if (health <= 0) {
      lose();
    }
  }
}

updateInventoryDisplay();

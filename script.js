//Do not alter the starter code
function main(){

  // 1. Create Character constructor function
  function Character(health, strength, agility) {
    this.health = health;
    this.strength = strength;
    this.agility = agility;
  }

  // 2. Create Warrior constructor function inheriting Character
  function Warrior(health, strength, agility, weaponType) {
    Character.call(this, health, strength, agility);
    this.weaponType = weaponType;
  }
  Warrior.prototype = Object.create(Character.prototype);
  Warrior.prototype.constructor = Warrior;

  // 3. Create Mage constructor function inheriting Character
  function Mage(health, strength, agility, spellType) {
    Character.call(this, health, strength, agility);
    this.spellType = spellType;
  }
  Mage.prototype = Object.create(Character.prototype);
  Mage.prototype.constructor = Mage;

  // 4. Create Archer constructor function inheriting Character
  function Archer(health, strength, agility, arrowType) {
    Character.call(this, health, strength, agility);
    this.arrowType = arrowType;
  }
  Archer.prototype = Object.create(Character.prototype);
  Archer.prototype.constructor = Archer;

  // 5 & 6. Create constructor function for Hero inheriting Warrior and Mage
  function Hero(health, strength, agility, weaponType, spellType, specialAbility) {
    // Call both parent constructors to set up the inherited properties
    Warrior.call(this, health, strength, agility, weaponType);
    Mage.call(this, health, strength, agility, spellType);
    this.specialAbility = specialAbility;
  }
  // Link the prototype chain to one of the parents (Warrior)
  Hero.prototype = Object.create(Warrior.prototype);
  Hero.prototype.constructor = Hero;

  // 7. Create constructor function for Enemy inheriting Character
  function Enemy(health, strength, agility, enemyType) {
    Character.call(this, health, strength, agility);
    this.enemyType = enemyType;
  }
  Enemy.prototype = Object.create(Character.prototype);
  Enemy.prototype.constructor = Enemy;

  let warrior1 = new Warrior(100, 50, 30, "sword");
  let mage1 = new Mage(80, 20, 50, "fireball");
  let archer1 = new Archer(90, 40, 40, "poison");
  let hero1 = new Hero(120, 60, 40, "axe", "ice", "double damage");
  let enemy1 = new Enemy(200, 80, 20, "goblin");
  
  console.log(warrior1);
  console.log(mage1);
  console.log(archer1);
  console.log(hero1);
  console.log(enemy1);
  
  return { Character, Hero, Warrior, Mage, Archer, Enemy };
}
import * as Phaser from "phaser";
import Player from "./Player";
import Enemy from "./Enemy";
import UI from "./UI";

export default class MainScene extends Phaser.Scene {
  player!: Player;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  enemies!: Phaser.Physics.Arcade.Group;
  ui!: UI;

  constructor() {
    super("MainScene");
  }

  preload() {
    this.load.image("player", "/sprites/player.png");
    this.load.image("enemy", "/sprites/enemy.png");

    this.load.audio("jump", "/sounds/jump.wav");
    this.load.audio("coin", "/sounds/coin.wav");
  }

  create() {
    this.cursors = this.input.keyboard!.createCursorKeys();

    /* WORLD */
    this.physics.world.setBounds(0, 0, 3000, 500);

    /* GROUND */
    const ground = this.physics.add.staticGroup();
    const groundRect = this.add.rectangle(1500, 480, 3000, 40, 0x334155);
    this.physics.add.existing(groundRect, true);
    ground.add(groundRect);

    /* PLAYER */
    this.player = new Player(this, 100, 300);

    this.physics.add.collider(this.player, ground);

    /* CAMERA */
    this.cameras.main.startFollow(this.player);
    this.cameras.main.setBounds(0, 0, 3000, 500);

    /* ENEMIES */
    this.enemies = this.physics.add.group();

    for (let i = 0; i < 5; i++) {
      const enemy = new Enemy(this, 400 + i * 300, 420);
      this.enemies.add(enemy);
    }

    this.physics.add.collider(this.enemies, ground);

    this.physics.add.collider(this.player, this.enemies, () => {
      this.scene.restart();
    });

    /* UI */
    this.ui = new UI(this);
  }

  update() {
    this.player.move(this.cursors);

    this.enemies.children.each((enemy) => {
      (enemy as Enemy).update();
      return true; // ✅ REQUIRED
    });
  }
}

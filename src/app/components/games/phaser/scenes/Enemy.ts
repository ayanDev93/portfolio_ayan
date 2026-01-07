import * as Phaser from "phaser";

export default class Enemy extends Phaser.Physics.Arcade.Sprite {
  speed = 60;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "enemy");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setVelocityX(-this.speed);
    this.setBounce(1);
    this.setCollideWorldBounds(true);
  }

  update() {
    const body = this.body as Phaser.Physics.Arcade.Body;

    if (!body) return;

    if (body.velocity.x === 0) {
      this.setVelocityX(this.flipX ? this.speed : -this.speed);
      this.toggleFlipX();
    }
  }
}

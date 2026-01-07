import * as Phaser from "phaser";

export default class Player extends Phaser.Physics.Arcade.Sprite {
  body!: Phaser.Physics.Arcade.Body; // 👈 tell TS this WILL exist

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, "player");

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setBounce(0.1);
    this.setScale(1.2);

    // Safe now
    this.body.setSize(20, 28);
  }

  move(cursors: Phaser.Types.Input.Keyboard.CursorKeys) {
    if (cursors.left?.isDown) {
      this.setVelocityX(-200);
      this.anims.play("run", true);
      this.setFlipX(true);
    } else if (cursors.right?.isDown) {
      this.setVelocityX(200);
      this.anims.play("run", true);
      this.anims.play("run", true);
      this.setFlipX(false);
    } else {
      this.setVelocityX(0);
      this.anims.play("idle", true);
    }

    // body is now guaranteed
    if (
      (cursors.up?.isDown || cursors.space?.isDown) &&
      this.body.blocked.down
    ) {
      this.setVelocityY(-420);
      this.scene.sound.play("jump");
    }
  }
}

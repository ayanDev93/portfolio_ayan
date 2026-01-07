import * as Phaser from "phaser";

export default class UI {
  private scene: Phaser.Scene;
  private scoreText!: Phaser.GameObjects.Text;
  private muteBtn!: Phaser.GameObjects.Text;
  private score = 0;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    this.create();
  }

  private create() {
    // Score
    this.scoreText = this.scene.add
      .text(16, 16, "Score: 0", {
        fontSize: "20px",
        color: "#ffffff",
        fontFamily: "monospace",
      })
      .setScrollFactor(0);

    // Mute toggle
    this.muteBtn = this.scene.add
      .text(760, 16, "🔊", { fontSize: "20px" })
      .setScrollFactor(0)
      .setInteractive();

    this.muteBtn.on("pointerdown", () => {
      this.scene.sound.mute = !this.scene.sound.mute;
      this.muteBtn.setText(this.scene.sound.mute ? "🔇" : "🔊");
    });
  }

  addScore(value: number) {
    this.score += value;
    this.scoreText.setText(`Score: ${this.score}`);
  }

  reset() {
    this.score = 0;
    this.scoreText.setText("Score: 0");
  }
}

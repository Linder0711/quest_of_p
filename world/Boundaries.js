// Boundaries.js
export default class Boundaries {
  constructor(scene) {
    this.scene = scene;
    this.physics = scene.physics;
  }
  // add a wall
  addWall(side) {
    const x = side === 'left' ? -5 : 1505;
    const wall = this.scene.add.rectangle(x, 450, 10, 10000, 0x000000, 0);
    this.physics.add.existing(wall, true);
    this.physics.add.collider(this.scene.player, wall);
  }
  // add a ceiling
  addRoof() {
    const roof = this.scene.add.rectangle(400, 0, 9000, 10, 0x000000, 0);
    this.physics.add.existing(roof, true);
    this.physics.add.collider(this.scene.player, roof);
  }
  // add a floor
  addFloor() {
    const floor = this.scene.add.rectangle(400, 1500, 9000, 10, 0x000000, 0);
    this.physics.add.existing(floor, true);
    this.physics.add.collider(this.scene.player, floor);
  }
  // optional helpers
  addBox() {
    this.addWall('left');
    this.addWall('right');
    this.addRoof();
    this.addFloor();
  }
}

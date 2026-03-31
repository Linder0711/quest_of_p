// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class forest2 extends BaseScene {  
  constructor() { super('forest2'); }
    preload() {
  super.preload();
   this.load.image("tiles", 'assets/maps/TILESET.png');
   this.load.tilemapTiledJSON("map5", 'assets/maps/forest2_2.tmj');
}
//Create
  create(data) {
    // Bring in the base logic
      const map = this.make.tilemap({ key: "map5" });
  const tileset = map.addTilesetImage("TILESET", "tiles");

  const ground = map.createLayer("Tile Layer 1", tileset, 0, 0);
    this.createCommon(data);
    // Scene-specific setup
    this.add.text(250, 400, 'forest2', { color: '#0f0', fontSize: '24px' });
        ground.setCollisionByExclusion([-1]);
  this.physics.add.collider(this.player, ground);
//Wall, floor or roof
//this.boundaries.addRoof();
this.boundaries.addFloor();
//this.boundaries.addWall('left');
//this.boundaries.addWall('right');
}
//what happens during play
update() {
this.player.update();
//Where do they go
this.checkTransitions({
left: 'forest1',
right: 'forest3',
up: 'forest5',
//down: 'nothing',
});
}
}
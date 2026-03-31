// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class forest1 extends BaseScene {  
  constructor() { super('forest1'); }
  //preload
  preload() {
  super.preload();
   this.load.image('forestbg', 'assets/forest.png');
   this.load.image('forestbg2', 'assets/forest4.png');
   this.load.image("tiles", 'assets/maps/TILESET.png');
   this.load.tilemapTiledJSON("map3", 'assets/maps/forest1.tmj');
}
//Create
  create(data) {
    //Kellys sky
    console.log(this.cameras.main.width / this.cameras.main.zoom);
  const bg = this.add.image(0, 0, "forestbg")
  .setOrigin(0,0)
  .setDepth(-1)
  .setScrollFactor(0.05);
  //a placeholder to test paralax. the image is garbage
        const bg2 = this.add.image(0, 0, "forestbg2")
  .setOrigin(0,0)
  .setDepth(0)
  .setDisplaySize(1010, 800)
  .setScrollFactor(0.3);
  const map = this.make.tilemap({ key: "map3" });
  const tileset = map.addTilesetImage("TILESET", "tiles");

  const ground = map.createLayer("Tile Layer 1", tileset, 0, 0);
    //load the floor  
  //const layout = [
  //{startX: 0, y: 1400,tiles: 10,texture: 'stone',type: 'floor', },
  //{startX: 300, y: 1450,tiles: 6,texture: 'stone',type: 'floor', },
  //{startX: 700, y: 1370,tiles: 1,texture: 'stone',type: 'floor', },
  //{startX: 500, y: 1400,tiles: 50,texture: 'stone',type: 'floor', },
  //{startX: 1450, y: 950,tiles: 10,texture: 'stone',type: 'platform', orientation:'vertical'},
  //{startX: 1400, y: 1350,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1300, y: 1300,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1400, y: 1250,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1300, y: 1200,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1200, y: 1150,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1100, y: 1100,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1000, y: 1050,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1100, y: 1000,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1200, y: 950,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1300, y: 900,tiles: 2,texture: 'stone',type: 'platform'},
  //{startX: 1000, y: 1200,tiles: 6,texture: 'stone',type: 'platform'}
  
//];
    // Bring in the base logic
    this.createCommon(data);
    // Scene-specific setup
    this.add.text(250, 400, 'forest1', { color: '#0f0', fontSize: '24px' });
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
left: 'shop_cart',
right: 'forest2',
up: 'forest4',
//down: 'nothing',
});
}
}
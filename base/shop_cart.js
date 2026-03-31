// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class shop_cart extends BaseScene {  
  constructor() { super('shop_cart'); }
    
  preload() {
   super.preload();
   this.load.image('homebg', 'assets/home.png');
   this.load.image("tiles", 'assets/maps/TILESET.png');
   this.load.tilemapTiledJSON("map2", 'assets/maps/village.tmj');
}
//Create
  create(data) {
  //load the floor  
  const map = this.make.tilemap({ key: "map2" });
  const tileset = map.addTilesetImage("TILESET", "tiles");

  const ground = map.createLayer("Tile Layer 1", tileset, 0, 0);
  //bring in base
  this.createCommon(data);
    // Scene-specific setup
    this.add.text(250, 400, 'shop_cart', { color: '#0f0', fontSize: '24px' });
        ground.setCollisionByExclusion([-1]);
  this.physics.add.collider(this.player, ground);
//Wall, floor or roof
this.boundaries.addRoof();
this.boundaries.addFloor();
//this.boundaries.addWall('left');
//this.boundaries.addWall('right');
}
//what happens during play
update() {
this.player.update();
//Where do they go
this.checkTransitions({
left: 'home',
right: 'forest1',
//up: 'nothing',
//down: 'nothing',
});
}
}

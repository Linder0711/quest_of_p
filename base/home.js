// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class home extends BaseScene {  
  constructor() { super('home'); }
//preload
  preload() {
   super.preload();
   this.load.image('homebg', 'assets/home.png');
   this.load.image("tiles", 'assets/maps/TILESET.png');
   this.load.tilemapTiledJSON("map1", 'assets/maps/village.tmj');
}
//Create
  create(data) {
    //a placeholder background
    const bg = this.add.image(250, 250, "homebg")
  .setOrigin(0.5)
  .setDepth(-1)
  .setDisplaySize(500, 500);
  const map = this.make.tilemap({ key: "map1" });
  const tileset = map.addTilesetImage("TILESET", "tiles");

  const ground = map.createLayer("Tile Layer 1", tileset, 0, 0);
  //bring in base scene
  this.createCommon(data);
    // Scene-specific setup, works so I know which scene i'm in.
    this.add.text(250, 400, 'Home', { color: '#0f0', fontSize: '24px' });
        ground.setCollisionByExclusion([-1]);
  this.physics.add.collider(this.player, ground);
    //Barriers, this was automated. my excel added comments where it wasn't needed
    this.boundaries.addRoof();
    this.boundaries.addFloor(); 
    //this.boundaries.addWall('left');
    //this.boundaries.addWall('right');
  }
  //what happens during play
  update() {
    this.player.update();
    //Where do they go, again my excel added comments to nothing
    this.checkTransitions({
      left: 'npc_screen',
      right: 'shop_cart',
      //up: 'nothing',
      //down: 'nothing'
    });
  }
}


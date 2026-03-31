// importing player, boundaries and platforms
import Player from '../player/Player.js';
import Boundaries from './Boundaries.js';
import Platforms from './Platforms.js';
export default class BaseScene extends Phaser.Scene {
  constructor(key) {
    super(key);
  }
  preload() {
    // Create platform manager and preload assets through it
    this.platformManager = new Platforms(this);
    this.platformManager.preload();
  }
  // Reusable spawn functions, for screen transitions
  //I have kept the dimensions hardcoded for now because I'm still playing with them
  spawnXFrom = (t) => (t === 'left' ? 50 : t === 'right' ? this.worldWidth - 30 : 400);
  spawnyFrom = (t) => (t === 'below' ? this.worldHeight - 30 : t === 'above' ? 50 : 900);
  //this is where I decide what screen to go to once i leave. my matrix dictated where the destination is
  checkTransitions(sceneMap) {
  const p = this.player;
  const margin = 20;
  const vx = this.player.body.velocity.x
  const vy = this.player.body.velocity.y
  if (p.x < margin && sceneMap.left) {
    this.scene.start(sceneMap.left, { spawn: 'right'
      , spawnY: p.y
      ,vx: p.body.velocity.x
      ,vy: p.body.velocity.y 
    });
  }
  else if (p.x > this.worldWidth - margin && sceneMap.right) {
    this.scene.start(sceneMap.right, { spawn: 'left', spawnY: p.y, vx: p.body.velocity.x, vy: p.body.velocity.y});
  }
  else if (p.y < margin && sceneMap.up) {
    this.scene.start(sceneMap.up, { spawn: 'below', spawnX: p.x, vx: p.body.velocity.x, vy: p.body.velocity.y});
  }
  else if (p.y > this.worldHeight - margin && sceneMap.down) {
    this.scene.start(sceneMap.down, { spawn: 'above', spawnX: p.x,  vx: p.body.velocity.x, vy: p.body.velocity.y });
  }
}
  //this is what every scene loads
  createCommon(data, layout, movingLayout, ghostLayout) {
    //dimentions

    this.worldWidth = 2048;
    this.worldHeight = 1024;
    //spawning
    let spawnX, spawnY;

    if (data?.spawn === 'custom') {
      spawnX = data.spawnX ?? 400;
      spawnY = data.spawnY ?? 900;
    } else if (data?.spawn === 'above' || data?.spawn === 'below') {
      spawnX = data.spawnX ?? 400;
      spawnY = this.spawnyFrom(data?.spawn);
    } else {
      spawnX = this.spawnXFrom(data?.spawn);
      spawnY = data.spawnY ?? 900;
    }
    // add in Priscilla
    this.player = new Player(this, spawnX, spawnY);
    //Spawn with speed? this feels wrong.
      if (data?.vx !== undefined) {
  this.player.body.setVelocity(data.vx, data.vy);
}
    // physics
    this.boundaries = new Boundaries(this);
    this.physics.world.setBounds(0, 0, this.worldWidth, this.worldHeight);
    this.terrain = this.platformManager.createTerrain(layout);
    this.physics.add.collider(this.player, this.terrain);
    this.movingPlatforms = this.platformManager.createMovingPlatforms(movingLayout);
    this.physics.add.collider(this.player, this.movingPlatforms, this.handlePlatformContact, null, this);
    //if (this.movingPlatforms && this.movingPlatforms.preUpdate) {
    //this.movingPlatforms.preUpdate(); // update velocities each frame
//}
    this.ghostPlatforms = this.platformManager.ghostTerrain(ghostLayout);
    // the camera
    this.cameras.main.startFollow(this.player);
    this.cameras.main.setBounds(0, 0, this.worldWidth, this.worldHeight);
    this.cameras.main.setZoom(1.5);
    this.cameras.main.setDeadzone(200, 150);   
  }
// for moving platforms
//handlePlatformContact(player, platform) {
  //if (player.body.touching.down && platform.body.touching.up) {
    //player.currentPlatform = platform;
  //}
//}
}

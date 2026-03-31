// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class npc_screen extends BaseScene {  
  constructor() { super('npc_screen'); }
//Create
  create(data) {
  //load the floor  
  const layout = [
  { startX: 0,
    y: 500,
    tiles: 30,
    texture: 'stone',
    type: 'floor',
  }];
  //bring in base
  this.createCommon(data, layout);
    // Scene-specific setup
    this.add.text(250, 400, 'npc_screen', { color: '#0f0', fontSize: '24px' });
    // Add walls, platforms, NPCs, etc. later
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
left: 'fieldsgate',
right: 'home',
//up: 'nothing',
//down: 'nothing',
});
}
}

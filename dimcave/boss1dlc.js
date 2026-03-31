// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class boss1dlc extends BaseScene {  
  constructor() { super('boss1dlc'); }
//Create
  create(data) {
    // Bring in the base logic
    this.createCommon(data);
    // Scene-specific setup
    this.add.text(250, 400, 'boss1dlc', { color: '#0f0', fontSize: '24px' });
//Wall, floor or roof
//this.boundaries.addRoof();
this.boundaries.addFloor();
//this.boundaries.addWall('left');
this.boundaries.addWall('right');
}
//what happens during play
update() {
this.player.update();
//Where do they go
this.checkTransitions({
left: 'combatdlc',
//right: 'nothing',
up: 'verticleplatdlc3',
//down: 'nothing',
});
}
}
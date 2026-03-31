// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class tunnelenterance extends BaseScene {  
  constructor() { super('tunnelenterance'); }
//Create
  create(data) {
    // Bring in the base logic
    this.createCommon(data);
    // Scene-specific setup
    this.add.text(250, 400, 'tunnelenterance', { color: '#0f0', fontSize: '24px' });
//Wall, floor or roof
this.boundaries.addRoof();
//this.boundaries.addFloor();
this.boundaries.addWall('left');
//this.boundaries.addWall('right');
}
//what happens during play
update() {
this.player.update();
//Where do they go
this.checkTransitions({
//left: 'nothing',
right: 'fields1',
//up: 'nothing',
down: 'tunnel1',
});
}
}
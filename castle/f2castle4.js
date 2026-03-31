// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class f2castle4 extends BaseScene {  
  constructor() { super('f2castle4'); }
//Create
  create(data) {
    // Bring in the base logic
    this.createCommon(data);
    // Scene-specific setup
    this.add.text(250, 400, 'f2castle4', { color: '#0f0', fontSize: '24px' });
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
left: 'f2castle3',
right: 'staircase2',
//up: 'nothing',
//down: 'nothing',
});
}
}

// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class b1castle3 extends BaseScene {  
  constructor() { super('b1castle3'); }
//Create
  create(data) {
    // Bring in the base logic
    this.createCommon(data);
    // Scene-specific setup
    this.add.text(250, 400, 'basement 3', { color: '#0f0', fontSize: '24px' });
//Wall, floor or roof
//this.boundaries.addRoof();
//this.boundaries.addFloor();
//this.boundaries.addWall('left');
//this.boundaries.addWall('right');
}
//what happens during play
update() {
this.player.update();
//Where do they go
this.checkTransitions({
left: 'b1castle2',
right: 'b1castle4',
up: 'f1castle3',
down: 'b2castle2',
});
}
}

// import base scene
import BaseScene from '../world/BaseScene.js';
//export class
export default class light2plat1 extends BaseScene {  
  constructor() { super('light2plat1'); }
//Create
  create(data) {
    // Bring in the base logic
    this.createCommon(data);
    // Scene-specific setup
    this.add.text(250, 400, 'light2plat1', { color: '#0f0', fontSize: '24px' });
//Wall, floor or roof
//this.boundaries.addRoof();
//this.boundaries.addFloor();
//this.boundaries.addWall('left');
this.boundaries.addWall('right');
}
//what happens during play
update() {
this.player.update();
//Where do they go
this.checkTransitions({
left: 'light2combat',
//right: 'nothing',
up: 'lakecombat',
down: 'rewardlake',
});
}
}
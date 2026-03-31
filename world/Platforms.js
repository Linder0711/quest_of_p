// Platforms.js
export default class Platforms {
  constructor(scene) {
    this.scene = scene;
    this.physics = scene.physics;
  }
  //add in placeholder art
  preload() {
    const load = this.scene.load;
    load.image('stone', 'assets/floor.png');
    load.image('stone2', 'assets/platform.png');
  }
  //normal terrain
  createTerrain(layoutArray = []) {
    const terrainGroup = this.physics.add.staticGroup();

    //the array
    layoutArray.forEach(row => {
      const {
        startX = 0,
        y = 0,
        tiles = 1,
        texture = 'stone',
        type = 'floor',
        orientation = 'horizontal'
      } = row;
      //set constants
      const tex = this.scene.textures.get(texture).getSourceImage();
      const tileWidth = tex.width;
      const tileHeight = tex.height;
      // Loop through number of tiles, position depends on orientation
      for (let i = 0; i < tiles; i++) {
        const tileX =
          orientation === 'vertical'
            ? startX
            : startX + i * tileWidth;
        const tileY =
          orientation === 'vertical'
            ? y + i * tileHeight
            : y;

        //make the image have the same physics as body
        const tile = terrainGroup.create(tileX, tileY, texture);
        tile.setOrigin(0, 1);
        tile.refreshBody();
        tile.terrainType = type;
        tile.orientation = orientation;
        tile.body.setSize(tileWidth - 2, tileHeight - 2);
        tile.body.setOffset(1, 1);
if (orientation === 'vertical') {
    // Make it a skinny true wall
    tile.body.setSize(10, tileHeight);
    tile.body.setOffset((tileWidth - 10) / 2, 0);
}
      }
    });
    return terrainGroup;
  }
//sneaky blocks we can pass through
ghostTerrain(layoutArray = []) {
  // Just a display group, no physics
  const ghostGroup = this.scene.add.group();
  //Array
  layoutArray.forEach(row => {
    const {
      startX = 0,
      y = 0,
      tiles = 1,
      texture = 'stone',
      type = 'ghost',
      orientation = 'horizontal'
    } = row;
    //Constants
    const tex = this.scene.textures.get(texture).getSourceImage();
    const tileWidth = tex.width;
    const tileHeight = tex.height;
    // Loop through number of tiles, position depends on orientation
    for (let i = 0; i < tiles; i++) {
      const tileX =
        orientation === 'vertical'
          ? startX
          : startX + i * tileWidth;
      const tileY =
        orientation === 'vertical'
          ? y - i * tileHeight
          : y;
      //add the image
      const tile = this.scene.add.image(tileX, tileY, texture);
      tile.setOrigin(0, 1);
      // purely cosmetic tagging
      tile.terrainType = type;
      tile.orientation = orientation;
      ghostGroup.add(tile);
    }
  });

  return ghostGroup;
}

//Moving platforms, return later.
createMovingPlatforms(layoutArray = []) {
  const group = this.physics.add.group({ immovable: true, allowGravity: false });
  layoutArray.forEach(row => {
    const {
      startX = 0,
      y = 0,
      texture = 'stone2',
      moveAxis = 'x',
      moveDistance = 200,
      moveSpeed = 100,
      moveDirection = 1
    } = row;
    const platform = group.create(startX, y, texture);
    platform.setOrigin(0, 1);
    platform.refreshBody();
    platform.body.moves = false;
    platform.prevX = platform.x;
    platform.prevY = platform.y;
    this.scene.tweens.add({
      targets: platform,
      x: moveAxis === 'x' ? startX + moveDistance * moveDirection : startX,
      y: moveAxis === 'y' ? y - moveDistance * moveDirection : y,
      duration: (moveDistance / moveSpeed) * 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut'
    });
  });
  group.preUpdate = () => {
    const dt = this.scene.game.loop.delta / 1000;
    group.children.each(platform => {
      const vx = (platform.x - platform.prevX) / dt;
      const vy = (platform.y - platform.prevY) / dt;
      platform.body.velocity.x = vx;
      platform.body.velocity.y = vy;
      platform.prevX = platform.x;
      platform.prevY = platform.y;
    });
  };
  return group;
}
}
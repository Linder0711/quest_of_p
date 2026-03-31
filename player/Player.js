export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y) 
  //Constructor. Adding variables. this is all really simple.
  {
    super(scene, x, y, 'player');
    // Add player to scene and enable physics, this was mine
    scene.add.existing(this);
    scene.physics.world.enable(this);
    //fall damage, start by stating player isn't falling.
    this.isFalling = false;
    this.fallStartY = null;
    // Fall upgrades (not used yet, but ready) - for when we get fall proc1 and later fall proc 2
    // this is future planning
    this.hasFallUpgrade = false;   // first mitigation
    this.hasFallImmunity = false;  // late-game "no fall damage"
    // Player size & boundaries. mine. simple
    this.setDisplaySize(20, 30);
    this.setCollideWorldBounds(true);
    // Gravity ON (real gravity) gravity to player. this will need adding to when we add the water level. DO NOT ADJUST YET
    this.body.setGravityY(900); // tune later
    // Movement constants. speed. will change.
    this.MOVE_SPEED = 180;
    // controlls. we will update this as we go.
    this.cursors = scene.input.keyboard.createCursorKeys();
    // stunned and checking where we begin from.
    this.isStunned = false;
    this.currentPlatform = null;
    // Jump logic, i may remove coyote time. jump feels good so far
    this.JUMP_VELOCITY = -450;  
    this.COYOTE_TIME = 120;     
    this.coyoteTimer = 0;
    this.JUMP_BUFFER_TIME = 120; 
    this.jumpBufferTimer = 0;
    this.jumpHeld = false;
    this.body.setDrag(0, 0);
    this.body.setBounce(0, 0);
    this.body.setFriction(0, 0);
  }
//now we update, this is where stuff happens. this is where I would have done all the work
  update(time, delta) {
    if (this.body.blocked.left || this.body.blocked.right) {
    // this is EXTREMELY important:
    this.body.blocked.down = false;
    this.body.touching.down = false;
}
    // If stunned later: block input
    if (this.isStunned) return;
    const dt = delta;
    //run the handlers. this is beautiful. I love it.
    this.handleHorizontal(dt);
    this.handleCoyote(dt);
    this.handleJumpBuffer(dt);
    this.handleJumping(dt);
    this.handleFalling(dt);
  }
handleHorizontal() {
  const left = this.cursors.left.isDown;
  const right = this.cursors.right.isDown;

  if (left && !right) {
    this.body.setVelocityX(-this.MOVE_SPEED);
  }
  else if (right && !left) {
    this.body.setVelocityX(this.MOVE_SPEED);
  }
  else if (this.isGrounded()) {
    // Grounded = instant stop feels good
    this.body.setVelocityX(0);
  }
  else {
    // In air touching wall = DO NOT SET X TO ZERO
    // A bit of drift prevents sticky behaviour
    this.body.setVelocityX(this.body.velocity.x * 0.4);
  }
}
  //used in Coyote handler, checks if player is touching the ground
  isGrounded() {
    return this.body.blocked.down || this.body.touching.down;
}
//only apply the timer if we walk off the edge. again I may remove this.
handleCoyote(dt) {
    if (this.isGrounded()) {
        this.coyoteTimer = this.COYOTE_TIME;
    } else {
        this.coyoteTimer -= dt;
        
    }
}
//jump buffer handler, just makes the game feel smoother. bunny hop enabled
handleJumpBuffer(dt) {
    if (this.cursors.up.isDown) {
        this.jumpBufferTimer = this.JUMP_BUFFER_TIME;
        this.jumpHeld = true;
    } else {
        this.jumpHeld = false;
        this.jumpBufferTimer -= dt;
    }
}
//the logic for jumping
handleJumping(dt) {
    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
        this.body.setVelocityY(this.JUMP_VELOCITY);
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.jumpHeld = true;
        return;
    }
    // if we let go of jump we stop jumping. important.
    if (!this.cursors.up.isDown && this.jumpHeld && this.body.velocity.y < 0) {
        this.body.setVelocityY(this.body.velocity.y * 0.45);
        this.jumpHeld = false;
    }
}
//this calculates the fall distance. I like this one. it doesn't do anything, just calculates
handleFalling(dt) {
  const vy = this.body.velocity.y;
  const grounded = this.isGrounded();
  // --- Start of a fall: first frame we are in the air AND going down ---
  if (!grounded && vy > 0 && !this.isFalling) {
    this.isFalling = true;
    this.fallStartY = this.y;   // start tracking from here (ledge or jump apex)
  }
  // --- Landing: we were falling, now grounded ---
  if (grounded && this.isFalling) {
    const fallDistance = this.y - this.fallStartY; // y increases downward in Phaser
    this.isFalling = false;
    this.fallStartY = null;
    // Ignore tiny jitters
    if (fallDistance > 1) {
      this.evaluateFallDistance(fallDistance);
    }
  }
}
//Now we apply the logic to the fall distance
evaluateFallDistance(dist) {
  // Handle fall immunity (late game)
  if (this.hasFallImmunity) {
    console.log(`Fall ${Math.round(dist)}px → SAFE (immunity)`);
    return;
  }
  // Base thresholds, we can amaend if it feels too harsh
  let safeLimit = 150;
  let hurtLimit = 300;
  let badLimit  = 500;
  // First mitigation doubles the thresholds, upgrades
  if (this.hasFallUpgrade) {
    safeLimit *= 2;
    hurtLimit *= 2;
    badLimit  *= 2;
  }
//start with everything being set to safe, we don't want to break her neck the first step
  let tier = 'safe';
  if (dist < safeLimit) {
    tier = 'safe';
  } else if (dist < hurtLimit) {
    tier = 'hurt';
  } else if (dist < badLimit) {
    tier = 'badly hurt';
  } else {
    tier = 'fatal';
  }
  // LATER: as per chatGPT Request
  // - apply HP damage based on tier
  // - call this.enterStun()
  // - trigger VFX / SFX
}
}

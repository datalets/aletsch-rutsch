AFRAME.registerComponent('player-controls', {
  schema: {
    acceleration: { default: 20 }
  },

  init: function () {
    this.keys = {};
    this.el.sceneEl.addEventListener('keydown', this.onKeyDown.bind(this));
    this.el.sceneEl.addEventListener('keyup', this.onKeyUp.bind(this));
  },

  tick: function (time, delta) {
    var force = new CANNON.Vec3();
    var el = this.el;
    var data = this.data;

    // Get key states.
    var keys = this.keys;

    // Up and down.
    if (keys.KeyW || keys.ArrowUp) { force.z -= data.acceleration; }
    if (keys.KeyS || keys.ArrowDown) { force.z += data.acceleration; }

    // Left and right.
    if (keys.KeyA || keys.ArrowLeft) { force.x -= data.acceleration; }
    if (keys.KeyD || keys.ArrowRight) { force.x += data.acceleration; }

    // Apply force.
    el.body.applyForce(force, el.body.position);
  },

  onKeyDown: function (evt) {
    this.keys[evt.code] = true;
  },

  onKeyUp: function (evt) {
    this.keys[evt.code] = false;
  }
});

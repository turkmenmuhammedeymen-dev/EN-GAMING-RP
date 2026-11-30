/* EN GAMING RP — PlayCanvas greybox bootstrap
 * Attach this script to an entity with a Script Component.
 * Prototype only: generated blockout city + simple third-person movement.
 * No combat, weapons, multiplayer, persistence, or production collision system.
 */
var EnGamingRpBootstrap = pc.createScript('enGamingRpBootstrap');

EnGamingRpBootstrap.prototype.initialize = function () {
    if (this.app.__enGamingRpStarted) return;
    this.app.__enGamingRpStarted = true;
    this._keys = Object.create(null);
    this._move = new pc.Vec3();
    this._yaw = 0;
    this._speed = 8;
    this._buildWorld();
    this._buildPlayer();
    this._buildCamera();
    this._buildHud();
    this._bindInput();
    this.app.on('update', this._update, this);
    this.on('destroy', this._cleanup, this);
};

EnGamingRpBootstrap.prototype._material = function (color, roughness) {
    var m = new pc.StandardMaterial();
    m.diffuse = new pc.Color(color[0], color[1], color[2]);
    m.shininess = 18;
    m.useMetalness = false;
    m.update();
    return m;
};

EnGamingRpBootstrap.prototype._box = function (name, x, y, z, sx, sy, sz, material) {
    var e = new pc.Entity(name);
    e.addComponent('render', { type: 'box', material: material });
    e.setLocalScale(sx, sy, sz);
    e.setPosition(x, y, z);
    this.app.root.addChild(e);
    return e;
};

EnGamingRpBootstrap.prototype._buildWorld = function () {
    var ground = this._material([0.20, 0.27, 0.24]);
    var road = this._material([0.10, 0.11, 0.13]);
    var concrete = this._material([0.42, 0.45, 0.48]);
    var glass = this._material([0.20, 0.34, 0.43]);
    var accent = this._material([0.62, 0.66, 0.70]);
    this._box('CityGround', 0, -0.35, 0, 180, 0.5, 180, ground);
    this._box('MainRoad_NS', 0, -0.08, 0, 14, 0.12, 180, road);
    this._box('MainRoad_EW', 0, -0.07, 0, 180, 0.12, 14, road);
    // Sidewalk strips around the central intersection.
    this._box('Sidewalk_N', 0, 0.02, -9, 18, 0.18, 2, concrete);
    this._box('Sidewalk_S', 0, 0.02, 9, 18, 0.18, 2, concrete);
    this._box('Sidewalk_E', 9, 0.02, 0, 2, 0.18, 18, concrete);
    this._box('Sidewalk_W', -9, 0.02, 0, 2, 0.18, 18, concrete);

    var blocks = [
        [-28, -28, 18, 24, 18], [28, -28, 22, 34, 20],
        [-30, 29, 24, 42, 22], [30, 30, 20, 27, 18],
        [-62, -20, 22, 31, 20], [62, -24, 24, 46, 22],
        [-62, 34, 20, 25, 20], [62, 38, 25, 38, 22]
    ];
    for (var i = 0; i < blocks.length; i++) {
        var b = blocks[i];
        var h = b[3];
        this._box('Building_' + (i + 1), b[0], h / 2, b[1], b[2], h, b[4], i % 2 ? glass : concrete);
        // Simple roof slab and entrance accent.
        this._box('Roof_' + (i + 1), b[0], h + 0.25, b[1], b[2] + 0.6, 0.5, b[4] + 0.6, accent);
    }
    // Road markings.
    var marking = this._material([0.88, 0.82, 0.55]);
    for (var z = -78; z <= 78; z += 13) this._box('RoadMark_NS_' + z, 0, 0.005, z, 0.22, 0.025, 5, marking);
    for (var x = -78; x <= 78; x += 13) this._box('RoadMark_EW_' + x, x, 0.006, 0, 5, 0.025, 0.22, marking);

    var light = new pc.Entity('Sun');
    light.addComponent('light', { type: 'directional', color: new pc.Color(1, 0.94, 0.82), intensity: 1.25, castShadows: true });
    light.setEulerAngles(45, 35, 0);
    this.app.root.addChild(light);
    this.app.scene.ambientLight = new pc.Color(0.42, 0.46, 0.52);
};

EnGamingRpBootstrap.prototype._buildPlayer = function () {
    var mat = this._material([0.12, 0.48, 0.82]);
    this.player = new pc.Entity('Player');
    this.player.addComponent('render', { type: 'capsule', material: mat });
    this.player.setLocalScale(0.85, 1.8, 0.85);
    this.player.setPosition(0, 1.1, 18);
    this.app.root.addChild(this.player);
    this._playerStart = this.player.getPosition().clone();
};

EnGamingRpBootstrap.prototype._buildCamera = function () {
    this.camera = new pc.Entity('GameplayCamera');
    this.camera.addComponent('camera', { clearColor: new pc.Color(0.48, 0.68, 0.84), farClip: 500 });
    this.app.root.addChild(this.camera);
    this.camera.setPosition(0, 5.5, 27);
    this.camera.lookAt(this.player.getPosition().x, 1.2, this.player.getPosition().z);
};

EnGamingRpBootstrap.prototype._buildHud = function () {
    if (typeof document === 'undefined') return;
    var root = document.createElement('div');
    root.id = 'en-gaming-rp-hud';
    root.style.cssText = 'position:fixed;left:16px;top:14px;z-index:10000;color:#fff;font:600 13px/1.5 Arial,sans-serif;text-shadow:0 2px 5px #000;pointer-events:none';
    root.innerHTML = '<div style="font-size:18px;letter-spacing:2px">EN GAMING RP</div><div>ŞEHİR TESTİ · PROTOTİP</div><div id="en-grp-hint">WASD / ok tuşları · Mobil: yön tuşları</div>';
    document.body.appendChild(root);
    this.hud = root;

    var pad = document.createElement('div');
    pad.style.cssText = 'position:fixed;right:18px;bottom:22px;z-index:10001;display:grid;grid-template-columns:52px 52px 52px;gap:6px;touch-action:none';
    var buttons = [
        ['','', ''], ['forward','▲',''], ['left','◀',''],
        ['back','▼',''], ['right','▶','']
    ];
    var self = this;
    buttons.forEach(function (b) {
        if (!b[0]) { var spacer = document.createElement('div'); pad.appendChild(spacer); return; }
        var el = document.createElement('button');
        el.type = 'button'; el.textContent = b[1];
        el.setAttribute('aria-label', b[0]);
        el.style.cssText = 'width:52px;height:48px;border:1px solid #ffffff88;border-radius:12px;background:#152536bb;color:white;font-size:20px;touch-action:none';
        var down = function (ev) { ev.preventDefault(); self._keys['touch_' + b[0]] = true; };
        var up = function (ev) { ev.preventDefault(); self._keys['touch_' + b[0]] = false; };
        el.addEventListener('pointerdown', down);
        ['pointerup','pointercancel','pointerleave'].forEach(function (name) { el.addEventListener(name, up); });
        pad.appendChild(el);
        self._touchElements.push(el);
    });
    document.body.appendChild(pad);
    this.touchPad = pad;
};

EnGamingRpBootstrap.prototype._bindInput = function () {
    var self = this;
    this._onKeyDown = function (e) { self._keys[e.code] = true; };
    this._onKeyUp = function (e) { self._keys[e.code] = false; };
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', function () { self._keys = Object.create(null); });
    this._blurHandler = function () { self._keys = Object.create(null); };
    window.addEventListener('blur', this._blurHandler);
    this._touchElements = [];
};

EnGamingRpBootstrap.prototype._update = function (dt) {
    if (!this.player || !this.camera) return;
    var k = this._keys;
    var forward = k.KeyW || k.ArrowUp || k.touch_forward;
    var back = k.KeyS || k.ArrowDown || k.touch_back;
    var left = k.KeyA || k.ArrowLeft || k.touch_left;
    var right = k.KeyD || k.ArrowRight || k.touch_right;
    var x = (right ? 1 : 0) - (left ? 1 : 0);
    var z = (back ? 1 : 0) - (forward ? 1 : 0);
    var len = Math.sqrt(x * x + z * z);
    if (len > 0) {
        x /= len; z /= len;
        var pos = this.player.getPosition();
        pos.x += x * this._speed * dt;
        pos.z += z * this._speed * dt;
        pos.x = pc.math.clamp(pos.x, -82, 82);
        pos.z = pc.math.clamp(pos.z, -82, 82);
        this.player.setPosition(pos);
        this.player.setEulerAngles(0, Math.atan2(x, z) * 180 / Math.PI, 0);
    }
    var p = this.player.getPosition();
    var target = new pc.Vec3(p.x, p.y + 4.2, p.z + 8.5);
    var current = this.camera.getPosition();
    var blend = 1 - Math.pow(0.001, dt);
    current.lerp(current, target, blend);
    this.camera.setPosition(current);
    this.camera.lookAt(p.x, p.y + 1.1, p.z);
};

EnGamingRpBootstrap.prototype._cleanup = function () {
    if (this._onKeyDown) window.removeEventListener('keydown', this._onKeyDown);
    if (this._onKeyUp) window.removeEventListener('keyup', this._onKeyUp);
    if (this._blurHandler) window.removeEventListener('blur', this._blurHandler);
    if (this.hud && this.hud.parentNode) this.hud.parentNode.removeChild(this.hud);
    if (this.touchPad && this.touchPad.parentNode) this.touchPad.parentNode.removeChild(this.touchPad);
};

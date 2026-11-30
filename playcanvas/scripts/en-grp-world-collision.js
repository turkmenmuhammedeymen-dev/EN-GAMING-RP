/* EN GAMING RP — lightweight greybox collision helper.
 * Attach to the same entity as the bootstrap script. Configure playerEntity.
 * Uses simple axis-aligned building bounds; not a replacement for a production physics engine.
 */
var EnGrpWorldCollision = pc.createScript('enGrpWorldCollision');
EnGrpWorldCollision.attributes.add('playerEntity', { type: 'entity' });
EnGrpWorldCollision.attributes.add('moveSpeed', { type: 'number', default: 7 });
EnGrpWorldCollision.attributes.add('worldLimit', { type: 'number', default: 84 });
EnGrpWorldCollision.prototype.initialize = function () {
    this._keys = Object.create(null);
    this._blocked = [
        [-37,-19,-40,-16], [17,39,-38,-18], [-42,-18,18,40],
        [20,40,19,41], [-73,-51,-30,-10], [50,74,-36,-12],
        [-72,-52,24,44], [49,75,26,50]
    ];
    this._down = this._onDown.bind(this); this._up = this._onUp.bind(this);
    window.addEventListener('keydown', this._down); window.addEventListener('keyup', this._up);
    this.on('destroy', this._cleanup, this);
};
EnGrpWorldCollision.prototype._onDown = function (e) { this._keys[e.code] = true; };
EnGrpWorldCollision.prototype._onUp = function (e) { this._keys[e.code] = false; };
EnGrpWorldCollision.prototype._collides = function (x,z) {
    for (var i=0;i<this._blocked.length;i++) {
        var b=this._blocked[i];
        if (x>b[0]-0.6 && x<b[1]+0.6 && z>b[2]-0.6 && z<b[3]+0.6) return true;
    }
    return false;
};
EnGrpWorldCollision.prototype.update = function (dt) {
    if (!this.playerEntity) return;
    var x=(this._keys.KeyD||this._keys.ArrowRight?1:0)-(this._keys.KeyA||this._keys.ArrowLeft?1:0);
    var z=(this._keys.KeyS||this._keys.ArrowDown?1:0)-(this._keys.KeyW||this._keys.ArrowUp?1:0);
    var n=Math.sqrt(x*x+z*z); if (!n) return; x/=n; z/=n;
    var p=this.playerEntity.getPosition(), nx=pc.math.clamp(p.x+x*this.moveSpeed*dt,-this.worldLimit,this.worldLimit);
    var nz=pc.math.clamp(p.z+z*this.moveSpeed*dt,-this.worldLimit,this.worldLimit);
    if (!this._collides(nx,p.z)) p.x=nx;
    if (!this._collides(p.x,nz)) p.z=nz;
    this.playerEntity.setPosition(p);
};
EnGrpWorldCollision.prototype._cleanup = function () {
    window.removeEventListener('keydown',this._down); window.removeEventListener('keyup',this._up);
};

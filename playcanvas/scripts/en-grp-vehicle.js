/* EN GAMING RP — arcade vehicle prototype. Assign a box/vehicle entity and camera.
 * Configure enter/exit through the script attributes in PlayCanvas.
 */
var EnGrpVehicle = pc.createScript('enGrpVehicle');
EnGrpVehicle.attributes.add('vehicleEntity',{type:'entity'});
EnGrpVehicle.attributes.add('cameraEntity',{type:'entity'});
EnGrpVehicle.attributes.add('maxSpeed',{type:'number',default:24});
EnGrpVehicle.attributes.add('acceleration',{type:'number',default:12});
EnGrpVehicle.attributes.add('turnRate',{type:'number',default:75});
EnGrpVehicle.prototype.initialize = function () {
    this.speed=0; this.active=false; this.keys=Object.create(null);
    this.down=this._down.bind(this); this.up=this._up.bind(this);
    window.addEventListener('keydown',this.down); window.addEventListener('keyup',this.up);
    this.on('destroy',this._cleanup,this);
};
EnGrpVehicle.prototype._down=function(e){this.keys[e.code]=true;if(e.code==='KeyE')this.active=!this.active;};
EnGrpVehicle.prototype._up=function(e){this.keys[e.code]=false;};
EnGrpVehicle.prototype.update=function(dt){
    if(!this.vehicleEntity)return;
    if(!this.active){this.speed*=Math.max(0,1-dt*2);return;}
    var throttle=(this.keys.KeyW||this.keys.ArrowUp?1:0)-(this.keys.KeyS||this.keys.ArrowDown?1:0);
    var steer=(this.keys.KeyD||this.keys.ArrowRight?1:0)-(this.keys.KeyA||this.keys.ArrowLeft?1:0);
    this.speed=pc.math.clamp(this.speed+throttle*this.acceleration*dt,-this.maxSpeed*0.4,this.maxSpeed);
    this.speed*=Math.max(0,1-dt*(throttle===0?0.8:0.12));
    var reverseFactor=this.speed<0?-1:1;
    this.vehicleEntity.rotate(0,steer*this.turnRate*dt*reverseFactor*Math.min(1,Math.abs(this.speed)/5),0);
    var f=this.vehicleEntity.forward, p=this.vehicleEntity.getPosition();
    p.add(f.clone().scale(this.speed*dt)); p.y=0.8; this.vehicleEntity.setPosition(p);
    if(this.cameraEntity){var cp=p.clone().add(new pc.Vec3(0,5,10));this.cameraEntity.setPosition(cp);this.cameraEntity.lookAt(p);}
};
EnGrpVehicle.prototype._cleanup=function(){window.removeEventListener('keydown',this.down);window.removeEventListener('keyup',this.up);};

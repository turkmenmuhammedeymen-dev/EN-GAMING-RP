/* EN GAMING RP — lightweight NPC patrol + interaction prompt.
 * Attach to an NPC entity. Patrol points are local-world coordinates.
 */
var EnGrpNpc = pc.createScript('enGrpNpc');
EnGrpNpc.attributes.add('playerEntity',{type:'entity'});
EnGrpNpc.attributes.add('patrolRadius',{type:'number',default:5});
EnGrpNpc.attributes.add('walkSpeed',{type:'number',default:1.2});
EnGrpNpc.attributes.add('interactionDistance',{type:'number',default:3});
EnGrpNpc.attributes.add('displayName',{type:'string',default:'Şehir sakini'});
EnGrpNpc.prototype.initialize=function(){
    this.origin=this.entity.getPosition().clone();this.target=this._newTarget();this.talkUntil=0;
    this._key=this._onKey.bind(this);window.addEventListener('keydown',this._key);
    this.on('destroy',function(){window.removeEventListener('keydown',this._key);},this);
};
EnGrpNpc.prototype._newTarget=function(){
    var a=Math.random()*Math.PI*2,r=2+Math.random()*this.patrolRadius;
    return new pc.Vec3(this.origin.x+Math.cos(a)*r,this.origin.y,this.origin.z+Math.sin(a)*r);
};
EnGrpNpc.prototype._onKey=function(e){
    if(e.code!=='KeyF'||!this.playerEntity)return;
    if(this.playerEntity.getPosition().distance(this.entity.getPosition())<=this.interactionDistance){
        this.talkUntil=Date.now()+3500;
        if(typeof document!=='undefined'){var el=document.getElementById('en-grp-npc-message');if(!el){el=document.createElement('div');el.id='en-grp-npc-message';el.style.cssText='position:fixed;left:50%;bottom:18%;transform:translateX(-50%);padding:12px 18px;background:#101b2ddd;color:white;border-radius:10px;font:14px Arial;z-index:10002';document.body.appendChild(el);}el.textContent=this.displayName+': Merhaba! Şehirdeki görevleri keşfet.';}
    }
};
EnGrpNpc.prototype.update=function(dt){
    if(Date.now()<this.talkUntil)return;
    var p=this.entity.getPosition(),d=this.target.clone().sub(p),len=d.length();
    if(len<0.35){this.target=this._newTarget();return;}
    d.normalize();this.entity.setPosition(p.add(d.scale(this.walkSpeed*dt)));
    this.entity.setEulerAngles(0,Math.atan2(d.x,d.z)*180/Math.PI,0);
};

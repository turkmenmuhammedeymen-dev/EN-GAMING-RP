/* EN GAMING RP — simple distance-based district visibility.
 * Add district root entities to districtRoots in the editor and assign playerEntity.
 * For production, replace visibility toggles with asset streaming and memory budgeting.
 */
var EnGrpDistrictStreamer=pc.createScript('enGrpDistrictStreamer');
EnGrpDistrictStreamer.attributes.add('playerEntity',{type:'entity'});
EnGrpDistrictStreamer.attributes.add('districtRoots',{type:'entity',array:true});
EnGrpDistrictStreamer.attributes.add('activeRadius',{type:'number',default:115});
EnGrpDistrictStreamer.attributes.add('refreshSeconds',{type:'number',default:0.5});
EnGrpDistrictStreamer.prototype.initialize=function(){this.timer=0;};
EnGrpDistrictStreamer.prototype.update=function(dt){
    if(!this.playerEntity)return;
    this.timer-=dt;if(this.timer>0)return;this.timer=this.refreshSeconds;
    var p=this.playerEntity.getPosition(),r2=this.activeRadius*this.activeRadius;
    for(var i=0;i<this.districtRoots.length;i++){
        var e=this.districtRoots[i];if(!e)continue;
        var q=e.getPosition(),dx=q.x-p.x,dz=q.z-p.z;
        e.enabled=(dx*dx+dz*dz)<=r2;
    }
};

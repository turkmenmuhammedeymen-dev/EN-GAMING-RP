/*
 * EN GAMING RP — Back4App Cloud Code
 * Deploy this file as the Back4App Cloud Code entry point (main.js).
 * Parse classes are created automatically on first save; no dashboard schema
 * creation is required. Never put the Back4App Master Key in client code.
 */
var GAME = {
  profile: "GamePlayerProfile",
  state: "GamePlayerState",
  chat: "GameChatMessage",
  vehicle: "GameVehicle",
  job: "GameJob",
  progress: "GameJobProgress",
  world: "GameWorldConfig"
};
var lastStateWrite = Object.create(null);
var lastChatWrite = Object.create(null);

function requireUser(request) {
  if (!request.user) throw new Parse.Error(Parse.Error.SESSION_MISSING, "Oturum gerekli.");
  return request.user;
}
function cleanText(value, max) {
  if (typeof value !== "string") return "";
  return value.replace(/[<>\u0000-\u001f]/g, "").trim().slice(0, max);
}
function finiteNumber(value, fallback, min, max) {
  var n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}
function ownedAcl(user) {
  var acl = new Parse.ACL();
  acl.setReadAccess(user, true);
  acl.setWriteAccess(user, true);
  return acl;
}
function findByUser(ClassName, user) {
  var q = new Parse.Query(ClassName);
  q.equalTo("owner", user);
  q.limit(1);
  return q.first({ useMasterKey: true });
}
function ensureProfile(user) {
  return findByUser(GAME.profile, user).then(function(profile) {
    if (profile) return profile;
    profile = new Parse.Object(GAME.profile);
    profile.set("owner", user);
    profile.set("displayName", "Oyuncu-" + user.id.slice(-5));
    profile.set("createdAtServer", new Date());
    profile.setACL(ownedAcl(user));
    return profile.save(null, { useMasterKey: true });
  });
}
function ensureWorld() {
  var q = new Parse.Query(GAME.world);
  q.equalTo("worldKey", "main");
  return q.first({ useMasterKey: true }).then(function(world) {
    if (world) return world;
    world = new Parse.Object(GAME.world);
    world.set("worldKey", "main");
    world.set("title", "EN GAMING RP");
    world.set("status", "prototype");
    world.set("spawn", { x: 0, y: 1, z: 18 });
    world.set("districts", ["Merkez", "Sanayi", "Sahil", "Konut"]);
    world.set("maxVisiblePlayers", 40);
    world.set("updatedAtServer", new Date());
    return world.save(null, { useMasterKey: true });
  });
}
function ensureJobs() {
  var seeds = [
    { code: "courier", title: "Kurye", description: "Merkezdeki teslimat noktasına ulaş.", reward: 250, target: { x: 0, z: 32 } },
    { code: "taxi", title: "Taksi Şoförü", description: "Doğu bölgesindeki yolcu noktasına ulaş.", reward: 350, target: { x: 110, z: 0 } },
    { code: "mechanic", title: "Tamirci", description: "Sanayi servis noktasına ulaş.", reward: 300, target: { x: -110, z: 55 } }
  ];
  return Promise.all(seeds.map(function(seed) {
    var q = new Parse.Query(GAME.job);
    q.equalTo("code", seed.code);
    return q.first({ useMasterKey: true }).then(function(existing) {
      if (existing) return existing;
      var job = new Parse.Object(GAME.job);
      job.set(seed);
      job.set("active", true);
      return job.save(null, { useMasterKey: true });
    });
  }));
}

Parse.Cloud.define("gameBootstrap", function(request) {
  var user = requireUser(request);
  return Promise.all([ensureProfile(user), ensureWorld(), ensureJobs()]).then(function(result) {
    var world = result[1];
    return {
      playerId: user.id,
      profile: { id: result[0].id, displayName: result[0].get("displayName") },
      world: {
        title: world.get("title"),
        status: world.get("status"),
        spawn: world.get("spawn"),
        districts: world.get("districts")
      },
      jobs: result[2].map(function(j) {
        return { code: j.get("code"), title: j.get("title"), description: j.get("description"), reward: j.get("reward") };
      })
    };
  });
});

Parse.Cloud.define("savePlayerState", function(request) {
  var user = requireUser(request);
  var now = Date.now();
  if (lastStateWrite[user.id] && now - lastStateWrite[user.id] < 700) {
    throw new Parse.Error(141, "Konum güncellemesi çok sık.");
  }
  lastStateWrite[user.id] = now;
  var p = request.params.position || {};
  var state = {
    x: finiteNumber(p.x, 0, -10000, 10000),
    y: finiteNumber(p.y, 1, -100, 1000),
    z: finiteNumber(p.z, 0, -10000, 10000),
    yaw: finiteNumber(request.params.yaw, 0, -360, 360),
    district: cleanText(request.params.district || "Merkez", 40),
    vehicleMode: request.params.vehicleMode === true
  };
  return findByUser(GAME.state, user).then(function(record) {
    if (!record) {
      record = new Parse.Object(GAME.state);
      record.set("owner", user);
      record.setACL(ownedAcl(user));
    }
    record.set("position", state);
    record.set("lastSeen", new Date());
    return record.save(null, { useMasterKey: true }).then(function(saved) {
      return { ok: true, id: saved.id, position: state };
    });
  });
});

Parse.Cloud.define("getNearbyPlayers", function(request) {
  requireUser(request);
  var p = request.params.position || {};
  var x = finiteNumber(p.x, 0, -10000, 10000);
  var z = finiteNumber(p.z, 0, -10000, 10000);
  var radius = finiteNumber(request.params.radius, 100, 10, 250);
  var cutoff = new Date(Date.now() - 45000);
  var q = new Parse.Query(GAME.state);
  q.greaterThan("lastSeen", cutoff);
  q.descending("lastSeen");
  q.limit(40);
  return q.find({ useMasterKey: true }).then(function(rows) {
    return rows.filter(function(r) {
      var pos = r.get("position") || {};
      return Math.hypot((pos.x || 0) - x, (pos.z || 0) - z) <= radius;
    }).map(function(r) {
      var pos = r.get("position") || {};
      return { playerId: r.get("owner").id, position: pos };
    });
  });
});

Parse.Cloud.define("sendGameChat", function(request) {
  var user = requireUser(request);
  var now = Date.now();
  if (lastChatWrite[user.id] && now - lastChatWrite[user.id] < 1800) {
    throw new Parse.Error(141, "Mesaj göndermek için biraz bekle.");
  }
  var message = cleanText(request.params.message, 180);
  if (!message) throw new Parse.Error(Parse.Error.INVALID_VALUE, "Mesaj boş olamaz.");
  lastChatWrite[user.id] = now;
  return ensureProfile(user).then(function(profile) {
    var row = new Parse.Object(GAME.chat);
    row.set("owner", user);
    row.set("displayName", profile.get("displayName"));
    row.set("message", message);
    row.set("channel", "global");
    row.set("createdAtServer", new Date());
    row.setACL(new Parse.ACL()); // Read through Cloud Code only.
    return row.save(null, { useMasterKey: true }).then(function(saved) {
      return { ok: true, id: saved.id };
    });
  });
});

Parse.Cloud.define("getGameChat", function(request) {
  requireUser(request);
  var q = new Parse.Query(GAME.chat);
  q.equalTo("channel", "global");
  q.descending("createdAtServer");
  q.limit(30);
  return q.find({ useMasterKey: true }).then(function(rows) {
    return rows.reverse().map(function(r) {
      return { name: r.get("displayName"), message: r.get("message"), at: r.get("createdAtServer") };
    });
  });
});

Parse.Cloud.define("completeGameJob", function(request) {
  var user = requireUser(request);
  var code = cleanText(request.params.code, 32);
  var q = new Parse.Query(GAME.job);
  q.equalTo("code", code);
  q.equalTo("active", true);
  return q.first({ useMasterKey: true }).then(function(job) {
    if (!job) throw new Parse.Error(Parse.Error.OBJECT_NOT_FOUND, "Görev bulunamadı.");
    var progressQuery = new Parse.Query(GAME.progress);
    progressQuery.equalTo("owner", user);
    progressQuery.equalTo("jobCode", code);
    return progressQuery.first({ useMasterKey: true }).then(function(progress) {
      return findByUser(GAME.state, user).then(function(stateRecord) {
        var pos = stateRecord && stateRecord.get("position");
        var target = job.get("target") || {};
        if (!pos || Math.hypot((pos.x || 0) - (target.x || 0), (pos.z || 0) - (target.z || 0)) > 7) {
          throw new Parse.Error(141, "Görev noktasına ulaşmalısın.");
        }
      }).then(function() {
      if (progress && progress.get("completed")) throw new Parse.Error(141, "Bu görev zaten tamamlandı.");
      if (!progress) {
        progress = new Parse.Object(GAME.progress);
        progress.set("owner", user);
        progress.set("jobCode", code);
        progress.setACL(ownedAcl(user));
      }
      progress.set("completed", true);
      progress.set("completedAtServer", new Date());
      return progress.save(null, { useMasterKey: true }).then(function() {
        return ensureProfile(user).then(function(profile) {
          var balance = finiteNumber(profile.get("credits"), 0, 0, 100000000);
          profile.set("credits", balance + job.get("reward"));
          return profile.save(null, { useMasterKey: true }).then(function() {
            return { ok: true, reward: job.get("reward"), credits: profile.get("credits") };
          });
        });
      });
      });
    });
  });
});

Parse.Cloud.define("saveVehicleState", function(request) {
  var user = requireUser(request);
  var p = request.params.position || {};
  var vehicleId = cleanText(request.params.vehicleId || "starter-car", 40);
  return findByUser(GAME.vehicle, user).then(function(vehicle) {
    if (!vehicle) {
      vehicle = new Parse.Object(GAME.vehicle);
      vehicle.set("owner", user);
      vehicle.set("vehicleId", vehicleId);
      vehicle.setACL(ownedAcl(user));
    }
    vehicle.set("position", {
      x: finiteNumber(p.x, 0, -10000, 10000),
      y: finiteNumber(p.y, 0, -100, 1000),
      z: finiteNumber(p.z, 0, -10000, 10000),
      yaw: finiteNumber(request.params.yaw, 0, -360, 360)
    });
    vehicle.set("updatedAtServer", new Date());
    return vehicle.save(null, { useMasterKey: true }).then(function(saved) {
      return { ok: true, id: saved.id };
    });
  });
});

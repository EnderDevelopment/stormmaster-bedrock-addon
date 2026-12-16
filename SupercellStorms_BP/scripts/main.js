import { world, system } from "@minecraft/server";

const CLOUD = "stormfx:supercell_cloud";
const TORNADO = "stormfx:elreno_tornado";

function getHeading(entity) {
  let h = entity.getDynamicProperty("stormfx:heading");
  if (typeof h !== "number") {
    h = Math.random() * Math.PI * 2;
    entity.setDynamicProperty("stormfx:heading", h);
  }
  h += (Math.random() - 0.5) * 0.15;
  entity.setDynamicProperty("stormfx:heading", h);
  return h;
}

function drift(entity, power) {
  const h = getHeading(entity);
  entity.applyImpulse({ x: Math.cos(h) * power, y: 0, z: Math.sin(h) * power });
}

function pullTo(entity, center, radius, power, lift) {
  const dx = center.x - entity.location.x;
  const dz = center.z - entity.location.z;
  const dist = Math.hypot(dx, dz);
  if (dist > radius || dist < 0.1) return;
  const f = (1 - dist / radius) * power;
  const dir = { x: dx / dist, z: dz / dist };
  entity.applyImpulse({ x: dir.x * f, y: lift * (1 - dist / radius), z: dir.z * f });
}

function stormTick() {
  const dims = world.getAllDimensions();
  for (const dim of dims) {
    const clouds = dim.getEntities({ type: CLOUD });
    const tornadoes = dim.getEntities({ type: TORNADO });

    // Pair tornadoes with the nearest cloud and ride under it.
    for (const t of tornadoes) {
      drift(t, 0.02);
      let best = null, bestD = 256;
      for (const c of clouds) {
        const d = Math.hypot(c.location.x - t.location.x, c.location.z - t.location.z);
        if (d < bestD) { best = c; bestD = d; }
      }
      if (best) {
        system.run(() => {
          t.teleport({ x: best.location.x, y: best.location.y - 20, z: best.location.z }, { keepVelocity: true });
        });
      }
    }

    // Clouds drift slowly and pull everything within a wide radius.
    for (const c of clouds) {
      drift(c, 0.005);
      for (const e of dim.getEntities({ location: c.location, maxDistance: 96 })) {
        if (e.typeId === CLOUD) continue;
        pullTo(e, c.location, 96, 0.04, 0.01);
      }
    }
  }
}

system.runInterval(() => {
  try { stormTick(); } catch { }
}, 10);

world.afterEvents.entitySpawn.subscribe((ev) => {
  const e = ev.entity;
  if (e && (e.typeId === CLOUD || e.typeId === TORNADO)) {
    system.run(() => {
      try { e.setDynamicProperty("stormfx:age", 0); } catch { }
    });
  }
});

export {};

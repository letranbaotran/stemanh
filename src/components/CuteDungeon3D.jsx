import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { PET_COMPANIONS } from '../data/cuteDungeonData';

const ARENA_HALF = 11.0;
const PILLARS = [
  { x: -4.8, z: -1.5 },
  { x: 4.8, z: -1.5 },
  { x: -4.8, z: -6.5 },
  { x: 4.8, z: -6.5 }
];

function createStoneTileTexture(baseHex, lineHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  const tiles = [
    [0, 0, 128, 128],
    [128, 0, 128, 128],
    [0, 128, 128, 128],
    [128, 128, 128, 128]
  ];
  tiles.forEach(([x, y, w, h], idx) => {
    ctx.fillStyle = idx % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(x + 3, y + 3, w - 6, h - 6);
    ctx.strokeStyle = lineHex;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 2, y + 2, w - 4, h - 4);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function createGlowSpriteTexture(innerColor = 'rgba(255,255,255,1)', outerColor = 'rgba(167,139,250,0.7)') {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.4, outerColor);
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export default function CuteDungeon3D({
  world,
  character,
  defeatedIds = [],
  openedChestIds = [],
  lowGraphics = false,
  onInteractEntity
}) {
  const mountRef = useRef(null);
  const playerPosRef = useRef({ x: 0, z: 7.5 });
  const targetMoveRef = useRef(null);
  const keysRef = useRef({});
  const mobileDirRef = useRef({ dx: 0, dz: 0 });
  const [nearEntity, setNearEntity] = useState(null);
  const [miniPos, setMiniPos] = useState({ x: 0, z: 7.5 });

  const defeatedSet = new Set(defeatedIds);
  const openedSet = new Set(openedChestIds);
  const petInfo = PET_COMPANIONS.find((p) => p.id === character?.petId) || PET_COMPANIONS[0];

  useEffect(() => {
    playerPosRef.current = { x: 0, z: 7.5 };
    targetMoveRef.current = null;
    setMiniPos({ x: 0, z: 7.5 });
  }, [world.id]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161130);
    scene.fog = new THREE.FogExp2(0x1a1338, lowGraphics ? 0.015 : 0.022);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 8.6, 14.2);

    const renderer = new THREE.WebGLRenderer({ antialias: !lowGraphics, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(lowGraphics ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !lowGraphics;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const glowTex = createGlowSpriteTexture('rgba(255,255,255,1)', 'rgba(196,181,253,0.75)');
    const goldGlowTex = createGlowSpriteTexture('rgba(255,255,255,1)', 'rgba(251,191,36,0.8)');

    // Bright Fantasy Lighting
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x4c1d95, 1.15);
    scene.add(hemi);

    const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.2);
    dirLight.position.set(7, 16, 10);
    if (!lowGraphics) {
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.width = 1024;
      dirLight.shadow.mapSize.height = 1024;
    }
    scene.add(dirLight);

    const portalLight = new THREE.PointLight(world.accentHex, 3.5, 20);
    portalLight.position.set(0, 3.2, -9.5);
    scene.add(portalLight);

    // Textured Floor
    const floorTex = createStoneTileTexture('#2d2354', 'rgba(167, 139, 250, 0.3)');
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(ARENA_HALF * 2 + 2, ARENA_HALF * 2 + 2),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.75, metalness: 0.1 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = !lowGraphics;
    scene.add(floor);

    // Glowing Magic Circle in center
    const magicCircle = new THREE.Mesh(
      new THREE.RingGeometry(2.5, 2.8, 48),
      new THREE.MeshBasicMaterial({ color: world.accentHex, side: THREE.DoubleSide, transparent: true, opacity: 0.65 })
    );
    magicCircle.rotation.x = -Math.PI / 2;
    magicCircle.position.set(0, 0.03, 0);
    scene.add(magicCircle);

    // Walls
    const wallTex = createStoneTileTexture('#221942', 'rgba(196, 181, 253, 0.22)');
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.85 });
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x4c1d95, roughness: 0.45, metalness: 0.25 });

    [
      [ARENA_HALF * 2 + 2, 2.8, 0.9, 0, 1.4, -ARENA_HALF - 0.6],
      [ARENA_HALF * 2 + 2, 2.8, 0.9, 0, 1.4, ARENA_HALF + 0.6],
      [0.9, 2.8, ARENA_HALF * 2 + 2, -ARENA_HALF - 0.6, 1.4, 0],
      [0.9, 2.8, ARENA_HALF * 2 + 2, ARENA_HALF + 0.6, 1.4, 0]
    ].forEach(([w, h, d, x, y, z]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
      m.position.set(x, y, z);
      scene.add(m);
    });

    // Crystal Pillars with Additive Glow Halos
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x3b2f6e, roughness: 0.5 });
    const crystalMat = new THREE.MeshStandardMaterial({
      color: world.accentHex,
      emissive: world.accentHex,
      emissiveIntensity: 1.1,
      roughness: 0.15
    });
    const pillarsList = [];
    PILLARS.forEach((p) => {
      const grp = new THREE.Group();
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.35, 1.4), trimMat);
      plinth.position.y = 0.175;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.62, 2.8, 12), pillarMat);
      col.position.y = 1.6;
      col.castShadow = !lowGraphics;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.28, 1.25), trimMat);
      cap.position.y = 3.0;
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.36), crystalMat);
      crystal.position.y = 3.65;

      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: glowTex, color: world.accentHex, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.85 })
      );
      halo.scale.set(2.4, 2.4, 1);
      halo.position.y = 3.65;

      grp.add(plinth, col, cap, crystal, halo);
      grp.position.set(p.x, 0, p.z);
      scene.add(grp);
      pillarsList.push(crystal);
    });

    // Glowing Boss Portal
    const portalArch = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.24, 14, 36, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.6, metalness: 0.6 })
    );
    portalArch.position.set(0, 0.2, -10.5);
    scene.add(portalArch);

    const portalVortex = new THREE.Mesh(
      new THREE.CircleGeometry(2.05, 32, 0, Math.PI),
      new THREE.MeshBasicMaterial({ color: world.accentHex, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
    );
    portalVortex.position.set(0, 0.2, -10.5);
    scene.add(portalVortex);

    // Floating Fireflies
    let particles = null;
    if (!lowGraphics) {
      const count = 85;
      const posArr = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        posArr[i * 3] = (Math.random() - 0.5) * 21;
        posArr[i * 3 + 1] = 0.5 + Math.random() * 4.2;
        posArr[i * 3 + 2] = (Math.random() - 0.5) * 21;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      particles = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({ map: goldGlowTex, size: 0.42, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      scene.add(particles);
    }

    // Click-to-move Ring
    const moveRing = new THREE.Mesh(
      new THREE.RingGeometry(0.35, 0.52, 24),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    moveRing.rotation.x = -Math.PI / 2;
    moveRing.position.y = 0.05;
    moveRing.visible = false;
    scene.add(moveRing);

    // Detailed Chibi 3D Hero with Glowing Wand
    const hero = new THREE.Group();
    const skinColor = new THREE.Color(character?.skinColor || '#f9a8d4');
    const hCape = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.88, 16), new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.45 }));
    hCape.position.y = 0.52;
    hCape.castShadow = !lowGraphics;

    const hHead = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 20), new THREE.MeshStandardMaterial({ color: 0xfff1f2, roughness: 0.55 }));
    hHead.position.y = 1.24;
    const hHair = new THREE.Mesh(new THREE.SphereGeometry(0.44, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55), new THREE.MeshStandardMaterial({ color: 0x4338ca }));
    hHair.position.y = 1.26;

    const eyeDark = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const eyeWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.07), eyeDark);
    const eyeR = eyeL.clone();
    eyeL.position.set(-0.14, 1.24, 0.37);
    eyeR.position.set(0.14, 1.24, 0.37);

    const hat = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.52, 16), new THREE.MeshStandardMaterial({ color: 0x7c3aed }));
    hat.position.y = 1.76;
    const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.05, 18), new THREE.MeshStandardMaterial({ color: 0xfbbf24 }));
    hatBrim.position.y = 1.54;

    const wandStick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 8), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
    wandStick.position.set(0.46, 0.82, 0.18);
    wandStick.rotation.x = 0.45;
    const wandStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.12), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 1.0 }));
    wandStar.position.set(0.46, 1.22, 0.36);
    const wandGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: goldGlowTex, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.9 }));
    wandGlow.scale.set(0.9, 0.9, 1);
    wandGlow.position.copy(wandStar.position);

    const heroAura = new THREE.Mesh(new THREE.RingGeometry(0.48, 0.62, 24), new THREE.MeshBasicMaterial({ color: skinColor, side: THREE.DoubleSide, transparent: true, opacity: 0.75 }));
    heroAura.rotation.x = -Math.PI / 2;
    heroAura.position.y = 0.04;

    hero.add(hCape, hHead, hHair, eyeL, eyeR, hat, hatBrim, wandStick, wandStar, wandGlow, heroAura);
    hero.position.set(playerPosRef.current.x, 0, playerPosRef.current.z);
    scene.add(hero);

    // Pet Companion
    const pet = new THREE.Group();
    const petBody = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), new THREE.MeshStandardMaterial({ color: petInfo.color, roughness: 0.45 }));
    petBody.position.y = 0.3;
    const earL = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.25, 10), new THREE.MeshStandardMaterial({ color: petInfo.color }));
    const earR = earL.clone();
    earL.position.set(-0.12, 0.58, 0);
    earR.position.set(0.12, 0.58, 0);
    pet.add(petBody, earL, earR);
    pet.position.set(playerPosRef.current.x + 1.0, 0, playerPosRef.current.z + 0.5);
    scene.add(pet);

    // NPC Mentor
    const npcGrp = new THREE.Group();
    const nBody = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.0, 14), new THREE.MeshStandardMaterial({ color: 0x0ea5e9 }));
    nBody.position.y = 0.55;
    const nHead = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 18), new THREE.MeshStandardMaterial({ color: 0xfef3c7 }));
    nHead.position.y = 1.25;
    const nStar = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 1.0 }));
    nStar.position.y = 2.0;
    npcGrp.add(nBody, nHead, nStar);
    npcGrp.position.set(world.npc.x, 0, world.npc.z);
    scene.add(npcGrp);

    // Chests
    world.chests.forEach((c) => {
      const opened = openedSet.has(c.id);
      const grp = new THREE.Group();
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.52, 0.62), new THREE.MeshStandardMaterial({ color: opened ? 0x64748b : 0xb45309 }));
      box.position.y = 0.26;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.66), new THREE.MeshStandardMaterial({ color: opened ? 0x94a3b8 : 0xfbbf24, emissive: opened ? 0 : 0x78350f, metalness: 0.6 }));
      trim.position.y = opened ? 0.68 : 0.52;
      grp.add(box, trim);
      grp.position.set(c.x, 0, c.z);
      scene.add(grp);
    });

    // Monsters (Alive = standing & glowing; Defeated = FALLEN DOWN + glowing English word orb!)
    const monsterMeshes = [];
    const fallenOrbs = [];
    world.monsters.forEach((m) => {
      const isDead = defeatedSet.has(m.id);
      const grp = new THREE.Group();
      const scale = m.isBoss ? 1.48 : 1.0;

      const mBody = new THREE.Mesh(
        new THREE.SphereGeometry(0.55 * scale, 20, 18),
        new THREE.MeshStandardMaterial({
          color: m.color,
          emissive: m.color,
          emissiveIntensity: isDead ? 0.05 : 0.3,
          transparent: isDead,
          opacity: isDead ? 0.55 : 1.0,
          roughness: 0.35
        })
      );
      mBody.position.y = 0.58 * scale;

      const mEyeL = new THREE.Mesh(new THREE.SphereGeometry(0.085 * scale), eyeWhite);
      const mEyeR = mEyeL.clone();
      mEyeL.position.set(-0.18 * scale, 0.66 * scale, 0.48 * scale);
      mEyeR.position.set(0.18 * scale, 0.66 * scale, 0.48 * scale);

      const mPupilL = new THREE.Mesh(new THREE.SphereGeometry(0.045 * scale), eyeDark);
      const mPupilR = mPupilL.clone();
      mPupilL.position.set(-0.18 * scale, 0.66 * scale, 0.54 * scale);
      mPupilR.position.set(0.18 * scale, 0.66 * scale, 0.54 * scale);

      if (m.isBoss) {
        const crown = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.4, 5), new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706 }));
        crown.position.y = 1.32 * scale;
        grp.add(crown);
      }

      grp.add(mBody, mEyeL, mEyeR, mPupilL, mPupilR);

      if (isDead) {
        // Monster FALLS DOWN on its side!
        grp.rotation.x = Math.PI / 2;
        grp.position.set(m.x, 0.25 * scale, m.z);
        scene.add(grp);

        // Glowing floating English Word Orb above fallen monster
        const wordOrb = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: goldGlowTex, color: 0xfde047, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.95 })
        );
        wordOrb.scale.set(1.5, 1.5, 1);
        wordOrb.position.set(m.x, 1.45, m.z);
        scene.add(wordOrb);
        fallenOrbs.push(wordOrb);
      } else {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(0.68 * scale, 0.84 * scale, 28),
          new THREE.MeshBasicMaterial({ color: m.isBoss ? 0xfbbf24 : 0xf472b6, side: THREE.DoubleSide })
        );
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.04;
        grp.add(ring);
        grp.position.set(m.x, 0, m.z);
        scene.add(grp);
        monsterMeshes.push({ data: m, grp });
      }
    });

    // Click-to-Move
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const onPointerDown = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObject(floor);
      if (hits.length > 0) {
        const pt = hits[0].point;
        const tx = Math.max(-ARENA_HALF + 1, Math.min(ARENA_HALF - 1, pt.x));
        const tz = Math.max(-ARENA_HALF + 1, Math.min(ARENA_HALF - 1, pt.z));
        targetMoveRef.current = { x: tx, z: tz };
        moveRing.position.set(tx, 0.05, tz);
        moveRing.visible = true;
      }
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    const onKeyDown = (e) => {
      keysRef.current[e.key.toLowerCase()] = true;
      targetMoveRef.current = null;
      moveRing.visible = false;
    };
    const onKeyUp = (e) => { keysRef.current[e.key.toLowerCase()] = false; };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId;
    const clock = new THREE.Clock();
    let lastMini = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();

      let dx = mobileDirRef.current.dx;
      let dz = mobileDirRef.current.dz;
      const k = keysRef.current;
      if (k['w'] || k['arrowup']) dz -= 1;
      if (k['s'] || k['arrowdown']) dz += 1;
      if (k['a'] || k['arrowleft']) dx -= 1;
      if (k['d'] || k['arrowright']) dx += 1;

      if (dx === 0 && dz === 0 && targetMoveRef.current) {
        const tx = targetMoveRef.current.x - playerPosRef.current.x;
        const tz = targetMoveRef.current.z - playerPosRef.current.z;
        const dist = Math.hypot(tx, tz);
        if (dist > 0.25) {
          dx = tx;
          dz = tz;
        } else {
          targetMoveRef.current = null;
          moveRing.visible = false;
        }
      }

      if (dx !== 0 || dz !== 0) {
        const len = Math.hypot(dx, dz);
        const speed = 6.6 * dt;
        const nx = Math.max(-ARENA_HALF + 1, Math.min(ARENA_HALF - 1, playerPosRef.current.x + (dx / len) * speed));
        const nz = Math.max(-ARENA_HALF + 1, Math.min(ARENA_HALF - 1, playerPosRef.current.z + (dz / len) * speed));
        const blocked = PILLARS.some((p) => Math.hypot(nx - p.x, nz - p.z) < 1.1);
        if (!blocked) {
          playerPosRef.current.x = nx;
          playerPosRef.current.z = nz;
        } else {
          targetMoveRef.current = null;
          moveRing.visible = false;
        }
        hero.rotation.y = Math.atan2(dx, dz);
      }

      hero.position.x = playerPosRef.current.x;
      hero.position.z = playerPosRef.current.z;

      pet.position.x += (hero.position.x + 1.0 - pet.position.x) * 0.09;
      pet.position.z += (hero.position.z + 0.55 - pet.position.z) * 0.09;
      pet.position.y = Math.abs(Math.sin(t * 4.5)) * 0.14;
      pet.rotation.y = hero.rotation.y;

      camera.position.x += (hero.position.x * 0.58 - camera.position.x) * 0.08;
      camera.position.z += (hero.position.z + 7.6 - camera.position.z) * 0.08;
      camera.lookAt(hero.position.x, 1.0, hero.position.z - 1.6);

      nStar.rotation.y = t * 2.2;
      pillarsList.forEach((c, i) => {
        c.rotation.y = t * 1.5 + i;
        c.position.y = 3.65 + Math.sin(t * 2.5 + i) * 0.1;
      });
      fallenOrbs.forEach((orb, i) => {
        orb.position.y = 1.45 + Math.sin(t * 3 + i) * 0.18;
      });
      if (particles) particles.rotation.y = t * 0.05;

      monsterMeshes.forEach((m, idx) => {
        m.grp.position.y = Math.abs(Math.sin(t * 2.6 + idx)) * 0.14;
      });

      let closest = null;
      let minDist = 2.4;

      const dNpc = Math.hypot(hero.position.x - world.npc.x, hero.position.z - world.npc.z);
      if (dNpc < minDist) {
        minDist = dNpc;
        closest = { type: 'npc', data: world.npc };
      }
      for (const c of world.chests) {
        if (openedSet.has(c.id)) continue;
        const d = Math.hypot(hero.position.x - c.x, hero.position.z - c.z);
        if (d < minDist) {
          minDist = d;
          closest = { type: 'chest', data: c };
        }
      }
      for (const m of world.monsters) {
        if (defeatedSet.has(m.id)) continue;
        const d = Math.hypot(hero.position.x - m.x, hero.position.z - m.z);
        if (d < minDist + (m.isBoss ? 0.6 : 0)) {
          minDist = d;
          closest = { type: 'monster', data: m };
        }
      }

      setNearEntity((prev) => {
        if (prev?.type === closest?.type && prev?.data?.id === closest?.data?.id && prev?.data?.name === closest?.data?.name) {
          return prev;
        }
        return closest;
      });

      if (t - lastMini > 0.12) {
        lastMini = t;
        setMiniPos({ x: hero.position.x, z: hero.position.z });
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [world.id, defeatedIds.length, openedChestIds.length, lowGraphics, character?.skinColor, character?.petId]);

  useEffect(() => {
    const onInteractKey = (e) => {
      if ((e.key.toLowerCase() === 'e' || e.key === ' ') && nearEntity) {
        e.preventDefault();
        onInteractEntity(nearEntity);
      }
    };
    window.addEventListener('keydown', onInteractKey);
    return () => window.removeEventListener('keydown', onInteractKey);
  }, [nearEntity, onInteractEntity]);

  const toMini = (val) => ((val + ARENA_HALF) / (ARENA_HALF * 2)) * 100;

  return (
    <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden', border: '3px solid #a78bfa', boxShadow: '0 0 28px rgba(167, 139, 250, 0.45)' }}>
      <div ref={mountRef} style={{ width: '100%', height: '400px', cursor: 'pointer' }} />

      {/* Mini-map */}
      <div
        style={{
          position: 'absolute', top: 12, right: 12, width: 102, height: 102, borderRadius: 16,
          background: 'rgba(15, 23, 42, 0.85)', border: '2px solid #a78bfa', overflow: 'hidden'
        }}
      >
        <div style={{ position: 'absolute', left: `${toMini(world.npc.x)}%`, top: `${toMini(world.npc.z)}%`, width: 8, height: 8, borderRadius: '50%', background: '#38bdf8', transform: 'translate(-50%,-50%)' }} />
        {world.chests.filter((c) => !openedSet.has(c.id)).map((c) => (
          <div key={c.id} style={{ position: 'absolute', left: `${toMini(c.x)}%`, top: `${toMini(c.z)}%`, width: 8, height: 8, background: '#fbbf24', borderRadius: 2, transform: 'translate(-50%,-50%)' }} />
        ))}
        {world.monsters.filter((m) => !defeatedSet.has(m.id)).map((m) => (
          <div key={m.id} style={{ position: 'absolute', left: `${toMini(m.x)}%`, top: `${toMini(m.z)}%`, width: m.isBoss ? 11 : 8, height: m.isBoss ? 11 : 8, borderRadius: '50%', background: m.isBoss ? '#fbbf24' : '#f472b6', transform: 'translate(-50%,-50%)' }} />
        ))}
        <div style={{ position: 'absolute', left: `${toMini(miniPos.x)}%`, top: `${toMini(miniPos.z)}%`, width: 10, height: 10, borderRadius: '50%', background: '#34d399', border: '2px solid #fff', transform: 'translate(-50%,-50%)' }} />
      </div>

      {/* Hint */}
      <div style={{ position: 'absolute', top: 12, left: 12, background: 'rgba(15, 23, 42, 0.82)', color: '#f8fafc', padding: '0.35rem 0.85rem', borderRadius: 999, fontSize: '0.78rem', fontWeight: 700 }}>
        👆 Chạm sàn để đi • WASD • E: Tương tác
      </div>

      {/* Mobile D-Pad */}
      <div style={{ position: 'absolute', bottom: 14, left: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 38px)', gap: 4 }}>
        <div />
        <button type="button" className="btn btn-sm" style={{ padding: 0, height: 38, background: 'rgba(255,255,255,0.9)', color: '#1e293b' }} onPointerDown={() => { mobileDirRef.current.dz = -1; }} onPointerUp={() => { mobileDirRef.current.dz = 0; }} onPointerLeave={() => { mobileDirRef.current.dz = 0; }}>▲</button>
        <div />
        <button type="button" className="btn btn-sm" style={{ padding: 0, height: 38, background: 'rgba(255,255,255,0.9)', color: '#1e293b' }} onPointerDown={() => { mobileDirRef.current.dx = -1; }} onPointerUp={() => { mobileDirRef.current.dx = 0; }} onPointerLeave={() => { mobileDirRef.current.dx = 0; }}>◀</button>
        <button type="button" className="btn btn-sm" style={{ padding: 0, height: 38, background: 'rgba(255,255,255,0.9)', color: '#1e293b' }} onPointerDown={() => { mobileDirRef.current.dz = 1; }} onPointerUp={() => { mobileDirRef.current.dz = 0; }} onPointerLeave={() => { mobileDirRef.current.dz = 0; }}>▼</button>
        <button type="button" className="btn btn-sm" style={{ padding: 0, height: 38, background: 'rgba(255,255,255,0.9)', color: '#1e293b' }} onPointerDown={() => { mobileDirRef.current.dx = 1; }} onPointerUp={() => { mobileDirRef.current.dx = 0; }} onPointerLeave={() => { mobileDirRef.current.dx = 0; }}>▶</button>
      </div>

      {nearEntity && (
        <div style={{ position: 'absolute', bottom: 16, right: 16 }}>
          <button
            type="button"
            className="btn"
            style={{ background: 'linear-gradient(135deg, #f472b6, #a855f7)', color: '#fff', fontSize: '0.95rem', padding: '0.75rem 1.25rem', boxShadow: '0 0 24px rgba(244,114,182,0.75)' }}
            onClick={() => onInteractEntity(nearEntity)}
          >
            ✨ [E] {nearEntity.type === 'npc' ? `Gặp ${nearEntity.data.name}` : nearEntity.type === 'chest' ? 'Mở rương kho báu' : `Đánh ${nearEntity.data.name}`}
          </button>
        </div>
      )}
    </div>
  );
}

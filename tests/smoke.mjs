import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildWorld,roads,races} from '../js/world.js';
import {carMesh} from '../js/geometry.js';
import {newCar,step} from '../js/physics.js';
const cars=JSON.parse(readFileSync(new URL('../data/vehicles.json',import.meta.url)));
const world=buildWorld();assert(world.a.every(Number.isFinite));
for(const c of cars){const m=carMesh(c);assert(m.body.a.every(Number.isFinite));assert(m.wheel.a.every(Number.isFinite));}
const p=newCar(),s={weather:'Clear',automatic:true,assist:true};
for(let i=0;i<600;i++)step(p,cars[0],{throttle:1},1/60,s);assert(p.speed>10);const v=p.speed;
for(let i=0;i<120;i++)step(p,cars[0],{brake:1},1/60,s);assert(p.speed<v);
for(let i=0;i<240;i++)step(p,cars[0],{throttle:1,steer:.6,hand:true},1/60,s);assert(Number.isFinite(p.x));assert(Math.abs(p.heading)>.1);
assert.equal(cars.length,10);assert.equal(races.length,6);assert.equal(roads.length,12);console.log('PASS: geometry, database, acceleration, braking, steering, route counts.');

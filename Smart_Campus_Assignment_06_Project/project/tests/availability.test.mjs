import test from 'node:test';
import assert from 'node:assert/strict';
const rooms=[
 {id:'r-101',name:'Ada Lovelace Hall',blocked:[{start:1000,end:1100,reason:'Scheduled maintenance'}]},
 {id:'r-102',name:'Turing Lab',blocked:[{start:540,end:600,reason:'Deep cleaning'}]},
 {id:'r-201',name:'Curie Seminar Room',blocked:[]},
 {id:'r-205',name:'Da Vinci Studio',blocked:[{start:900,end:1020,reason:'Equipment servicing'}]},
];
const bookings=[
 {roomId:'r-101',start:600,end:660,title:'Math Study Group'},
 {roomId:'r-101',start:720,end:840,title:'Faculty Review'},
 {roomId:'r-102',start:780,end:840,title:'CS Workshop'},
 {roomId:'r-201',start:600,end:720,title:'Chemistry Prep'},
 {roomId:'r-205',start:660,end:720,title:'Design Critique'},
 {roomId:'r-205',start:1080,end:1140,title:'Film Screening'},
 {roomId:'r-101',start:1350,end:1380,title:'Late Review Session'},
];
const fmt=m=>`${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
function validate(start,end,now){const errors=[];if(!Number.isInteger(start)||start<0||start>1440)errors.push('invalid start');if(!Number.isInteger(end)||end<0||end>1440)errors.push('invalid end');if(errors.length)return errors;if(end<=start)errors.push('end must be later');if(start<=now)errors.push('start must be future');if(end-start>120)errors.push('duration exceeds 120');return errors;}
function check(roomId,start,end,now=480){const errors=validate(start,end,now);if(errors.length)return {status:'Invalid',errors};const room=rooms.find(r=>r.id===roomId);const overlaps=(a,b,c,d)=>a<d&&c<b;const conflicts=[...room.blocked.filter(x=>overlaps(start,end,x.start,x.end)),...bookings.filter(x=>x.roomId===roomId&&overlaps(start,end,x.start,x.end))];return conflicts.length?{status:'Unavailable',conflicts}:{status:'Available',reason:`${room.name} ${fmt(start)}-${fmt(end)}`};}
test('T1 available room/time',()=>assert.equal(check('r-201',780,840).status,'Available'));
test('T2 existing booking overlap',()=>assert.equal(check('r-101',600,660).status,'Unavailable'));
test('T3 blocked slot overlap',()=>assert.equal(check('r-101',990,1050).status,'Unavailable'));
test('T4 adjacent booking endpoints are allowed',()=>assert.equal(check('r-101',660,720).status,'Available'));
test('T5 end must be after start',()=>assert.deepEqual(check('r-201',840,810).errors,['end must be later']))
test('T6 duration above 120 minutes rejected',()=>assert.deepEqual(check('r-201',780,930).errors,['duration exceeds 120']))
test('T7 start at/past current time rejected',()=>assert.deepEqual(check('r-201',450,480).errors,['start must be future']))
test('T8 repeated check after failure recalculates cleanly',()=>{assert.equal(check('r-201',840,810).status,'Invalid');assert.equal(check('r-201',780,840).status,'Available')});

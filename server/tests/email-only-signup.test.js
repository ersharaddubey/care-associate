const test=require('node:test');
const assert=require('node:assert/strict');
const {User}=require('../models');
const {ensureSparsePhoneIndex}=require('../phoneIndex');

const base={name:'A',email:'a@example.com'};

test('patient is valid without a phone number; associate and admin are not',()=>{
 assert.equal(new User({...base,role:'patient'}).validateSync(),undefined);
 assert.ok(new User({...base,role:'helper'}).validateSync().errors.phone);
 assert.ok(new User({...base,role:'admin'}).validateSync().errors.phone);
});

const fake=indexes=>{const calls=[];return{calls,indexes:async()=>indexes,dropIndex:async n=>calls.push(['drop',n]),createIndex:async(k,o)=>calls.push(['create',o.sparse,o.unique])}};

test('old non-sparse phone index is replaced once',async()=>{
 const c=fake([{name:'phone_1',unique:true}]);
 assert.equal(await ensureSparsePhoneIndex(c),true);
 assert.deepEqual(c.calls,[['drop','phone_1'],['create',true,true]]);
 const done=fake([{name:'phone_1',unique:true,sparse:true}]);
 assert.equal(await ensureSparsePhoneIndex(done),false);
 assert.deepEqual(done.calls,[]);
});

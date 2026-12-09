const test=require('node:test');
const assert=require('node:assert/strict');
const {app}=require('../index');
const {CallbackRequest}=require('../models');
function has(method,path){return app._router.stack.some(x=>x.route&&x.route.path===path&&x.route.methods[method]);}

test('public callback request and admin queue routes are mounted',()=>{
 assert.equal(has('post','/api/callback-requests'),true);
 assert.equal(has('get','/api/admin/callback-requests'),true);
 assert.equal(has('patch','/api/admin/callback-requests/:id'),true);
});

test('callback request schema stores only the contact details and workflow status needed for a callback',()=>{
 assert.ok(CallbackRequest.schema.path('name'));
 assert.ok(CallbackRequest.schema.path('phone'));
 assert.ok(CallbackRequest.schema.path('city'));
 assert.ok(CallbackRequest.schema.path('status'));
 assert.ok(CallbackRequest.schema.path('source'));
 assert.deepEqual(CallbackRequest.schema.path('status').enumValues,['pending','contacted','closed']);
});

test('hospital request route is mounted and the model stores the requested hospital',()=>{
 assert.equal(has('post','/api/hospital-requests'),true);
 assert.ok(CallbackRequest.schema.path('hospital'));
});

test('public stats route is mounted',()=>{
 assert.equal(has('get','/api/public/stats'),true);
});

const test=require('node:test');
const assert=require('node:assert/strict');
const {buildPublicStats}=require('../publicStats');
const min={bookings:10,associates:3,reviews:5};

test('public stats publish nothing while the system has little or no real data',()=>{
 assert.deepEqual(buildPublicStats({completedBookings:0,verifiedAssociates:0,reviewCount:0,reviewAverage:0},min),{});
 assert.deepEqual(buildPublicStats({completedBookings:9,verifiedAssociates:2,reviewCount:4,reviewAverage:5},min),{});
});

test('each figure appears only once it reaches its own minimum, with real values',()=>{
 assert.deepEqual(buildPublicStats({completedBookings:12,verifiedAssociates:2,reviewCount:4,reviewAverage:4.9},min),{completedBookings:12});
 assert.deepEqual(buildPublicStats({completedBookings:120,verifiedAssociates:7,reviewCount:31,reviewAverage:4.5667},min),{completedBookings:120,verifiedAssociates:7,reviews:{count:31,average:4.6}});
});

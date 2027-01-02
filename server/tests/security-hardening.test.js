const test=require('node:test');
const assert=require('node:assert/strict');
process.env.JWT_SECRET=process.env.JWT_SECRET||'x'.repeat(40);
const {adminPasswordIsStrong}=require('../adminAuth');
const {createCashfreeOrder}=require('../cashfree');
const fs=require('node:fs');
const path=require('node:path');
const src=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');

test('admin password must be 12+ characters and not digits only',()=>{
 assert.equal(adminPasswordIsStrong('123456'),false);
 assert.equal(adminPasswordIsStrong('123456789012'),false);
 assert.equal(adminPasswordIsStrong('short-Pw1!'),false);
 assert.equal(adminPasswordIsStrong('Correct-horse-battery-9'),true);
});

test('admin sessions last 1-2 days, others 30 days',()=>{
 const index=src('index.js');
 assert.match(index,/Math\.min\(2, Math\.max\(1/);
 assert.match(index,/u\.role === 'admin' \? `\$\{adminTokenDays\(\)\}d` : '30d'/);
});


test('JWT sessions are bound to the account role and reject stale tokens after role changes',()=>{
 const index=src('index.js');
 assert.match(index,/jwt\.sign\(\{ id: u\._id, role: u\.role \}/);
 assert.match(index,/typeof p\.role !== 'string' \|\| p\.role !== req\.user\.role/);
});

test('only the configured ADMIN_PHONE can authenticate as primary admin',()=>{
 const index=src('index.js');
 assert.match(index,/const isPrimaryAdmin = \(user\) =>[\s\S]*process\.env\.ADMIN_PHONE[\s\S]*user\.phone/);
 assert.match(index,/const isDelegatedAdmin = \(user\) =>[\s\S]*adminRoleTemplate[\s\S]*ADMIN_PERMISSIONS\.includes/);
 assert.match(index,/isPrimaryAdmin:isPrimaryAdmin\(u\)/);
 assert.match(index,/if \(!user \|\| user\.role !== 'admin' \|\| !isAuthorizedAdmin\(user\) \|\| !\(await bcrypt\.compare/);
 assert.match(index,/if \(!user \|\| user\.role !== 'admin' \|\| !isAuthorizedAdmin\(user\)\) throw new Error\('This administrator account is not authorized/);
 assert.match(index,/req\.user\.role === 'admin' && !isAuthorizedAdmin\(req\.user\)/);
});
test('admin staff can use per-account email OTP without gaining primary-admin privileges',()=>{
 const index=src('index.js');
 const adminAuth=src('adminAuth.js');
 assert.match(index,/user\.role !== 'admin' \|\| !isAuthorizedAdmin\(user\)/);
 assert.match(index,/This administrator account is not authorized to complete sign-in/);
 assert.match(adminAuth,/Array\.isArray\(admin\.adminPermissions\) \? emailOf\(admin\.email\) : emailOf\(process\.env\.ADMIN_EMAIL\)/);
 assert.match(adminAuth,/if \(Array\.isArray\(admin\.adminPermissions\) && !admin\.emailVerified\)/);
 assert.match(index,/!validEmail\(email\)/);
 assert.match(index,/emailVerified:false,city:'all',role:'admin'/);
 assert.match(index,/app\.patch\('\/api\/admin\/staff\/:id\/email',auth\('admin'\)/);
 assert.match(index,/user\.email=email;user\.emailVerified=false/);
 assert.match(index,/function requireSuperAdmin\(req,res\)\{if\(!isPrimaryAdmin\(req\.user\)\)/);
});
test('delegated admin permissions default-deny unknown APIs and map helper safety/finance actions',()=>{
 const index=src('index.js');
 assert.match(index,/path\.startsWith\('\/api\/admin\/helpers'\) && path\.includes\('\/suspension'\)/);
 assert.match(index,/path\.startsWith\('\/api\/admin\/helpers'\) && path\.includes\('\/payouts'\)/);
 assert.match(index,/path === '\/api\/admin' \|\| path === '\/api\/admin\/overview'/);
 assert.doesNotMatch(index,/path\.startsWith\('\/api\/admin'\) \|\| path === '\/api\/me'/);
});
test('public account registration cannot create admin roles or accept Mongo query objects as identifiers',()=>{
 const emailAuth=src('emailAuth.js');
 const index=src('index.js');
 assert.match(emailAuth,/\['patient','helper'\]\.includes\(role\)/);
 assert.match(index,/const phone = cleanText\(req\.body\.phone, 20\)/);
 assert.match(index,/const identifier = cleanText\(req\.body\.identifier \|\| req\.body\.email, 254\)/);
 assert.doesNotMatch(index,/User\.findOne\(req\.body\)/);
 assert.doesNotMatch(emailAuth,/User\.findOne\(req\.body\)/);
});
test('primary administrator can audit and revoke unexpected admin-role accounts',()=>{
 const index=src('index.js');
 assert.match(index,/app\.get\('\/api\/admin\/security\/admin-accounts',auth\('admin'\)/);
 assert.match(index,/app\.patch\('\/api\/admin\/security\/admin-accounts\/:id\/revoke',auth\('admin'\)/);
 assert.match(index,/REVOKE ADMIN ACCESS/);
 assert.match(index,/configured primary administrator cannot be revoked/);
 assert.match(index,/user\.isSuspended=true/);
 assert.match(index,/user\.suspensionReason='Administrator access revoked after security review'/);
 assert.match(index,/user\.suspendedBy=req\.user\._id/);
 assert.match(index,/isStaff:isDelegatedAdmin\(user\)/);
 assert.match(index,/isPrimary:isPrimaryAdmin\(user\)/);
});
test('test-data preview is primary-admin-only and returns inspectable marked records',()=>{
 const maintenance=src('adminMaintenance.js');
 assert.match(maintenance,/accountPhone !== configuredPhone/);
 assert.match(maintenance,/Model\.find\(filter\)\.select\(previewFields\[key\]\)/);
 assert.match(maintenance,/previewLimit: 100/);
 assert.match(maintenance,/hasOwnProperty\.call\(COLLECTIONS, req\.params\.kind\)/);
});
test('admin login no longer returns a token before the emailed code is verified',()=>{
 const index=src('index.js');
 assert.match(index,/startAdminOtp\(user\)/);
 assert.match(index,/\/api\/auth\/admin\/verify/);
});

test('referral reward is not credited at registration, only after first completed booking',()=>{
 assert.doesNotMatch(src('emailAuth.js'),/referralRewardBalance: 25/);
 assert.doesNotMatch(src('index.js'),/referralRewardBalance:25\}\}\);\n\}\n  res\.json/);
 assert.match(src('index.js'),/creditReferralReward\(b\)/);
});

test('reviewer bypass is disabled in production unless explicitly allowed, and never grants admin',()=>{
 const e=src('emailAuth.js');
 assert.match(e,/NODE_ENV === 'production' && String\(process\.env\.REVIEWER_ALLOW_IN_PRODUCTION/);
 assert.doesNotMatch(e,/\['patient', 'helper', 'admin'\]/);
});

test('Cashfree order creation requires WEB_APP_URL and has no default domain',async()=>{
 const old=process.env.WEB_APP_URL;delete process.env.WEB_APP_URL;
 process.env.CASHFREE_CLIENT_ID='a';process.env.CASHFREE_CLIENT_SECRET='b';
 await assert.rejects(()=>createCashfreeOrder({orderId:'o',amount:10,customerId:'c',customerPhone:'9999999999'}),/WEB_APP_URL/);
 assert.doesNotMatch(src('cashfree.js'),/\|\|'https:\/\/care-associate-website/);
 if(old)process.env.WEB_APP_URL=old;
});

test('CORS only allows configured origins',()=>{
 process.env.NODE_ENV='production';process.env.WEB_APP_URL='https://careassociate.in';process.env.CORS_ORIGINS='https://admin.example.com';
 const {allowedOrigins}=require('../cors');const o=allowedOrigins();
 assert.ok(o.has('https://careassociate.in'));assert.ok(o.has('https://admin.example.com'));
 assert.ok(!o.has('https://evil.example.com'));assert.ok(!o.has('http://localhost:5173'));
 assert.doesNotMatch(src('index.js'),/app\.use\(cors\(\)\)/);
});

test('system errors are masked, validation errors pass through',()=>{
 const {publicError}=require('../errors');
 assert.equal(publicError(new Error('Invalid date or time')).message,'Invalid date or time');
 const mongo=Object.assign(new Error('connect ECONNREFUSED 10.0.0.1:27017'),{name:'MongoNetworkError'});
 assert.deepEqual(publicError(mongo),{status:500,message:'Something went wrong. Please try again.'});
 assert.equal(publicError(new TypeError("Cannot read properties of undefined")).status,500);
 assert.equal(publicError(Object.assign(new Error('E11000 dup key'),{code:11000})).status,409);
 assert.equal(publicError(Object.assign(new Error('Cashfree error (401): secret'),{expose:false})).message,'Something went wrong. Please try again.');
 assert.doesNotMatch(src('index.js'),/error: e\.message/);
});

test('minimum payable floor is enforced and configurable',()=>{
 const {minPayable}=require('../pricing');
 delete process.env.MIN_PAYABLE_AMOUNT;
 assert.equal(minPayable(150),50);assert.equal(minPayable(30),30);
 process.env.MIN_PAYABLE_AMOUNT='100';assert.equal(minPayable(150),100);delete process.env.MIN_PAYABLE_AMOUNT;
 assert.doesNotMatch(src('index.js'),/Math\.max\(1,payable/);
});

test('website sends security headers on every route',()=>{
 const v=JSON.parse(fs.readFileSync(path.join(__dirname,'..','..','client','redirects-headers.json'),'utf8'));
 const all=v.headers.find(h=>h.source==='/(.*)');const keys=all.headers.map(h=>h.key);
 for(const k of ['X-Frame-Options','X-Content-Type-Options','Referrer-Policy','Strict-Transport-Security','Content-Security-Policy'])assert.ok(keys.includes(k),k);
});


test('test-data cleanup marks users explicitly and protects linked or administrator accounts',()=>{
 const maintenance=src('adminMaintenance.js');
 const models=src('models.js');
 const index=src('index.js');
 assert.match(models,/role:\{type:String,enum:\['patient','helper','admin'\],default:'patient'\}, isTestData:/);
 assert.match(index,/isTestData: !!u\.isTestData/);
 assert.match(maintenance,/record\.role === 'admin'/);
 assert.match(maintenance,/Booking\.countDocuments\(\{ \$or: \[\{ patient: id \}, \{ helper: id \}\] \}\)/);
 assert.match(maintenance,/Payout\.countDocuments\(\{ helper: id \}\)/);
 assert.match(maintenance,/PrivateDocument\.countDocuments\(\{ owner: id \}\)/);
 assert.match(maintenance,/ReferralWithdrawal\.countDocuments\(\{ \$or: \[\{ user: id \}, \{ reviewedBy: id \}\] \}\)/);
 assert.match(maintenance,/user\.aadhaarUploaded \|\| user\.panUploaded \|\| user\.photoUploaded \|\| user\.verified/);
 assert.match(maintenance,/referralRewardBalance/);
 assert.match(maintenance,/User\.deleteOne\(\{ _id: id, isTestData: true, role: \{ \$ne: 'admin' \} \}\)/);
});

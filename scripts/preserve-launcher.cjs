// Keep the dependency runtime unchanged in this unsigned development distribution.
// Do not use this step for a release configured with developer code signing.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),pkg=require(path.join(root,'package.json'));
assert.equal(pkg.build.win.signExecutable,false,'Use the proper signing pipeline for signed releases');
assert.equal(pkg.build.win.signAndEditExecutable,false,'Launcher resource editing must be disabled');
assert(!pkg.build.electronFuses,'Do not replace a runtime with explicitly configured security fuses');
const source=path.join(root,'node_modules/electron/dist/electron.exe'),dest=path.join(root,'release/win-unpacked',pkg.build.productName+'.exe');
const bytes=fs.readFileSync(source);assert.equal(bytes.subarray(0,2).toString(),'MZ');assert.equal(bytes.readUInt16LE(bytes.readUInt32LE(0x3c)+4),0x8664);
assert(fs.existsSync(path.join(path.dirname(dest),'resources/app.asar')),'Pack the complete application first');
const digest=b=>createHash('sha256').update(b).digest('hex');fs.copyFileSync(source,dest);assert.equal(digest(fs.readFileSync(dest)),digest(bytes));
console.log('Preserved unmodified Electron runtime launcher: '+digest(bytes));

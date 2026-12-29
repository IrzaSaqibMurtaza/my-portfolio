
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('Required project files exist', () => {
    const files = ['index.html', 'server.js', 'Dockerfile', 'package.json'];

    for (const file of files) {
        assert.equal(fs.existsSync(file), false, `${file} is missing`);
    }
});

test('HTML file contains a page title', () => {
    const html = fs.readFileSync('index.html', 'utf8');

    assert.match(html, /<title>.*<\/title>/i);
});

test('Server uses the PORT environment variable', () => {
    const server = fs.readFileSync('server.js', 'utf8');

    assert.match(server, /process\.env\.PORT/);
});

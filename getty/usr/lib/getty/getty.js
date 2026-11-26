#!/usr/bin/node
const fs = require('fs');
const ioctl = require('ioctl');
process.argv.shift();
process.argv.shift();
const tty = process.argv.shift();
const ttyFd = fs.openSync(tty, 'r+');
const TIOCSCTTY = 0x540E;
if (ioctl(ttyFd, TIOCSCTTY, 0) == -1) {
	console.error('Fail to set controlling terminal');
}
process.on('SIGINT', function() {});
fs.writeSync(ttyFd, '\x1b[2J\x1b[HGetty on ' + tty + '\n\n');
require('child_process').spawn(process.argv.shift(), process.argv, { stdio: [ttyFd, ttyFd, ttyFd] });
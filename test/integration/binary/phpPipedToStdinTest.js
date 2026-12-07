/*
 * PHPBin - Uniter CLI binary for executing PHP scripts
 * Copyright (c) Dan Phillimore (asmblah)
 * https://github.com/uniter/phpbin/
 *
 * Released under the MIT license
 * https://github.com/uniter/phpbin/raw/master/MIT-LICENSE.txt
 */

'use strict';

var childProcess = require('child_process'),
    expect = require('chai').expect;

describe('PHPBin binary piping of PHP code to stdin integration', function () {
    it('should correctly run a program that just prints a number', function (done) {
        childProcess.exec(
            'echo "<?php print 101;" | ' + __dirname + '/../../../bin/phpbin.js',
            function (error, stdout, stderr) {
                expect(stdout).to.equal('101');
                expect(stderr).to.equal('');
                expect(error).to.be.null;
                done();
            }
        );
    });

    it('should correctly run a program that raises a runtime error', function (done) {
        childProcess.exec(
            'echo "<?php myUndefinedFunc();" | ' + __dirname + '/../../../bin/phpbin.js',
            function (error, stdout, stderr) {
                // NB: Stdout should have a leading newline written out just before the message.
                expect(stdout).to.equal(
                    `
Fatal error: Uncaught Error: Call to undefined function myUndefinedFunc() in Standard input code:1
Stack trace:
#0 {main}
  thrown in Standard input code on line 1
`
                );
                expect(stderr).to.equal(
                    `PHP Fatal error:  Uncaught Error: Call to undefined function myUndefinedFunc() in Standard input code:1
Stack trace:
#0 {main}
  thrown in Standard input code on line 1
`
                );
                expect(error).not.to.be.null;
                expect(error.code).to.equal(255);
                done();
            }
        );
    });

    it('should correctly run a program that contains a syntax error', function (done) {
        childProcess.exec(
            'echo "<?php my <invalid PHP" | ' + __dirname + '/../../../bin/phpbin.js',
            function (error, stdout, stderr) {
                expect(stdout).to.equal(
                    `
Parse error: syntax error, unexpected 'P' in Standard input code on line 1
`
                );
                expect(stderr).to.equal(
                    `PHP Parse error:  syntax error, unexpected 'P' in Standard input code on line 1
`
                );
                expect(error).not.to.be.null;
                expect(error.code).to.equal(254);
                done();
            }
        );
    });
});

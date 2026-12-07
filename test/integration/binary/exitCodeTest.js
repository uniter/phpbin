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

describe('PHPBin binary exit code integration', function () {
    it('should exit the node process with the exit code passed to the exit statement', function (done) {
        childProcess.exec(
            __dirname + '/../../../bin/phpbin.js -r "exit(40);"',
            function (error, stdout, stderr) {
                expect(stdout).to.equal('');
                expect(stderr).to.equal('');
                expect(error).not.to.be.null;
                expect(error.code).to.equal(40);
                done();
            }
        );
    });
});

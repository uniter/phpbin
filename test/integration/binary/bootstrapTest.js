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

describe('PHPBin binary bootstrap integration', function () {
    it('should correctly handle a bootstrap .php file exiting', function (done) {
        childProcess.exec(
            __dirname + '/../../../bin/phpbin.js ' + __dirname + '/../fixtures/binary/bootstrap/entry.php',
            function (error, stdout, stderr) {
                expect(stdout).to.equal('Hello from bootstrap');
                expect(stderr).to.equal('');
                expect(error).not.to.be.null;
                expect(error.code).to.equal(123);
                done();
            }
        );
    });
});

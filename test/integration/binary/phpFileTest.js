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

describe('PHPBin binary PHP file path integration', function () {
    it('should correctly run a PHP file whose path is given as an argument', function (done) {
        childProcess.exec(
            __dirname + '/../../../bin/phpbin.js ' + __dirname + '/../fixtures/print_number.php',
            function (error, stdout, stderr) {
                expect(stdout).to.equal('1021');
                expect(stderr).to.equal('');
                expect(error).to.be.null;
                done();
            }
        );
    });
});

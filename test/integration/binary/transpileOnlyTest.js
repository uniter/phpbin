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

describe('PHPBin binary --transpile-only option integration', function () {
    it('should correctly transpile a program that just prints a number', function (done) {
        childProcess.exec(
            __dirname + '/../../../bin/phpbin.js -t -r "print 21;"',
            function (error, stdout, stderr) {
                expect(stdout).to.equal(
                    `require('phpruntime').compile(function(core) {
  var createInteger = core.createInteger,
    instrument = core.instrument,
    line, print = core.print;
  instrument(function() {
    return line;
  });
  line = 1;
  (line = 1, print((line = 1, createInteger(21))));
});

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIkNvbW1hbmQgbGluZSBjb2RlIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJxTEFBTSwwQkFBTSw2QkFBTixHIiwic291cmNlc0NvbnRlbnQiOlsiPD9waHAgcHJpbnQgMjE7Il19
`
                );
                expect(stderr).to.equal('');
                expect(error).to.be.null;
                done();
            }
        );
    });
});

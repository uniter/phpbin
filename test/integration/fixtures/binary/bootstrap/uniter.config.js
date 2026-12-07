/*
 * PHPBin - Uniter CLI binary for executing PHP scripts
 * Copyright (c) Dan Phillimore (asmblah)
 * https://github.com/uniter/phpbin/
 *
 * Released under the MIT license
 * https://github.com/uniter/phpbin/raw/master/MIT-LICENSE.txt
 */

'use strict';

module.exports = {
    settings: {
        dotphp: {
            bootstraps: [__dirname + '/my_bootstrap.php'],
        },
    }
};

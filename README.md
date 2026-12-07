# DotPHP

[![Build Status](https://github.com/uniter/phpbin/workflows/CI/badge.svg)](https://github.com/uniter/phpbin/actions?query=workflow%3ACI)

[Uniter](https://github.com/asmblah/uniter) CLI binary for executing PHP scripts.

## Installing

```shell
$ npm install --save phpbin
```

## Usage

```shell
$ phpbin --help 
Usage: phpbin <options> <path to PHP file>

  -u / --dump-ast       - Dump AST of PHP code instead of executing it
  -t / --transpile-only - Dump transpiled JS of PHP code instead of executing it
  -r / --run=<code>     - Run PHP <code> without using script tags <? ... ?>
  -h / --help           - Show this help
```

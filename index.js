#!/usr/bin/env node

const debounce = require('lodash.debounce');
const chokidar = require('chokidar');
const program = require('caporal');
const fs = require('fs');
const { spawn } = require('child_process');
const chalk = require('chalk').default;

program
    .version('0.0.1')
    .argument('[filename]', 'Name of a file to execute')
    // here, we are destructuring filename from args
    .action(async ({ filename }) => {
        const name = filename || 'index.js';

        try {
            await fs.promises.access(name);
        } catch (err) {
            throw new Error(`Could not find the file ${name}`);
        }

        let proc;
        const start = debounce(() => {
            // if a process is already running, terminate it before we start the new one
            if (proc) {
                proc.kill();
            }

            console.log(chalk.bold.bgMagentaBright('>>>>> Starting process...'));

            // assign the child process object that is returned from spawn to the variable proc
            proc = spawn('node', [name], { stdio: 'inherit' });
        }, 100);

        chokidar
            .watch('.')
            .on('add', start)
            .on('change', start)
            .on('unlink', start);
    });

program.parse(process.argv);


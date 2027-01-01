// A small script instead of EXERCISES=solutions in package.json, because that
// syntax does not work in the Windows terminal.
process.env.EXERCISES = 'solutions';
require('jest').run(['--config', 'exercise-checks/jest.config.js', ...process.argv.slice(2)]);

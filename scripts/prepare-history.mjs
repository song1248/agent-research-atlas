import { execFileSync } from 'node:child_process';

const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' });
if (shallow.trim() === 'true') {
  execFileSync('git', ['fetch', '--unshallow', '--no-tags', 'origin'], { stdio: 'inherit' });
}

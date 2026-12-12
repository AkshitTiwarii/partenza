// One shared animation loop for every display on the page.
const jobs = new Set();
let running = false;

const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
const frame = (fn) => (typeof requestAnimationFrame === 'function' ? requestAnimationFrame(fn) : setTimeout(() => fn(now()), 16));

function tick() {
  const t = now();
  for (const job of [...jobs]) {
    if (job.dur === Infinity) {
      const dt = Math.min(0.1, (t - job.last) / 1000);
      job.last = t;
      if (job.fn(dt, (t - job.start) / 1000) === false) jobs.delete(job);
      continue;
    }
    const p = Math.min(1, (t - job.start) / job.dur);
    job.fn(p);
    if (p >= 1) {
      jobs.delete(job);
      if (job.done) job.done();
    }
  }
  if (jobs.size) frame(tick);
  else running = false;
}

function add(job) {
  jobs.add(job);
  if (!running) {
    running = true;
    frame(tick);
  }
  return () => jobs.delete(job);
}

// Runs fn(progress) from 0 to 1 over `dur` milliseconds, then calls done. Returns a function that cancels it.
export function animate(dur, fn, done) {
  if (dur <= 0) {
    fn(1);
    if (done) done();
    return () => {};
  }
  return add({ start: now(), dur, fn, done });
}

// Runs fn(secondsSinceLastFrame, secondsSinceStart) on every frame until it returns false or is cancelled.
export function loop(fn) {
  const t = now();
  return add({ start: t, last: t, dur: Infinity, fn });
}

export const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

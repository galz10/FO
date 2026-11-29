import {UnsharedPool} from '../src/datatypes/intpool';

describe('UnsharedPool marks', () => {
  test('peekSinceMark sees ids returned after the pool shrank below the mark', () => {
    const pool = new UnsharedPool(8, 'maxEntities');
    pool.fillWithDescendingIntegers(1);          // 1..8 on the stack
    pool.mark();
    expect(pool.peekSinceMark(0)).toBeUndefined();

    const a = pool.take();
    const b = pool.take();
    const c = pool.take();                       // length drops below the mark
    pool.return(b);
    pool.return(c);                              // returned after the mark

    const seen = new Set<number>();
    for (let i = 0; ; i++) {
      const id = pool.peekSinceMark(i);
      if (id === undefined) break;
      seen.add(id);
    }
    // the two ids that came back must be visible; `a` was taken before the mark line moved
    expect(seen.has(b)).toBe(true);
    expect(seen.has(c)).toBe(true);
  });
});

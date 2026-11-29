import {Buffers} from '../src/buffers';
import {SharedAtomicPool} from '../src/datatypes/intpool';

describe('SharedAtomicPool', () => {
  test('take returns the ids that were pushed, in stack order', () => {
    const pool = new SharedAtomicPool(4, 'maxEntities', new Buffers(false));
    pool.fillWithDescendingIntegers(1);          // stack holds 1,2,3,4 with 1 on top
    const got = [pool.take(), pool.take(), pool.take(), pool.take()];
    expect(got).toEqual([1, 2, 3, 4]);
    expect(pool.length).toBe(0);
  });

  test('mark, take and return keeps the returned ids visible', () => {
    const pool = new SharedAtomicPool(8, 'maxEntities', new Buffers(false));
    pool.fillWithDescendingIntegers(1);
    pool.mark();
    const a = pool.take();
    const b = pool.take();
    const c = pool.take();
    pool.return(b);
    pool.return(c);
    const seen = new Set<number>();
    for (let i = 0; ; i++) {
      const id = pool.peekSinceMark(i);
      if (id === undefined) break;
      seen.add(id);
    }
    expect(seen.has(b)).toBe(true);
    expect(seen.has(c)).toBe(true);
    expect(seen.has(a)).toBe(false);
  });
});

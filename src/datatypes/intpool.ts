import {InternalError} from '../errors';
import type {Buffers} from '../buffers';


export interface Uint32Pool {
  length: number;
  take(): number;
  return(id: number): void;
  mark(): void;
  peekSinceMark(index: number): number | void;
  refill(source: number[]): void;
  fillWithDescendingIntegers(first: number): void;
}

const HEADER_LENGTH = 2;

export class UnsharedPool implements Uint32Pool {
  // layout: length, mark, ...uints
  private readonly data: Uint32Array;

  constructor(private readonly maxItems: number, private readonly configParamName: string) {
    this.data = new Uint32Array(
      new ArrayBuffer((maxItems + HEADER_LENGTH) * Uint32Array.BYTES_PER_ELEMENT));
  }

  get length(): number {
    return this.data[0];
  }

  take(): number {
    const length = --this.data[0];
    CHECK: if (length < 0) {
      throw new RangeError(
        `Pool capacity exceeded, please raise ${this.configParamName} above ${this.maxItems}`);
    }
    // A mark taken deeper in the stack must follow the pool down: once the length
    // drops below it, the marked region is gone and any later return lands above
    // an unreachable mark, so `peekSinceMark` would silently miss it.
    if (this.data[0] < this.data[1]) this.data[1] = this.data[0];
    return this.data[length + HEADER_LENGTH];
  }

  return(id: number): void {
    DEBUG: if (this.length >= this.maxItems) {
      throw new InternalError('Internal error, returned entity ID exceeded pool capacity');
    }
    this.data[this.length + HEADER_LENGTH] = id;
    this.data[0] += 1;
  }

  mark(): void {
    this.data[1] = this.data[0];
  }

  peekSinceMark(index: number): number | void {
    const i = this.data[1] + index;
    if (i < this.data[0]) return this.data[i + HEADER_LENGTH];
  }

  refill(source: number[]): void {
    if (!source.length) return;
    const length = this.length;
    const newLength = length + source.length;
    DEBUG: if (newLength > this.maxItems) {
      throw new InternalError('Internal error, returned entity ID exceeded pool capacity');
    }
    this.data.set(source, length + HEADER_LENGTH);
    this.data[0] = newLength;
  }

  fillWithDescendingIntegers(first: number): void {
    const lowerBound = this.length + HEADER_LENGTH;
    for (let i = this.data.length - 1; i >= lowerBound; i--) {
      this.data[i] = first++;
    }
    this.data[0] = this.data.length - HEADER_LENGTH;
  }
}


/**
 * A shared pool of u32's that uses atomic operations to deconflict concurrent callers of `take`.
 * The `return` method is not threadsafe.
 */
export class SharedAtomicPool {
  // layout: length, mark, ...uints
  private data: Uint32Array;

  constructor(
    private readonly maxItems: number, private readonly configParamName: string, buffers: Buffers
  ) {
    buffers.register(
      `pool.${configParamName}`, maxItems + HEADER_LENGTH, Uint32Array,
      (data: Uint32Array) => {this.data = data;}
    );
  }

  get length(): number {
    return this.data[0];
  }

  take(): number {
    // Atomics.sub returns the value *before* the subtraction, unlike the prefix
    // decrement used by the unshared pool. Reading the slot at that value picked the
    // entry above the top of the stack and skipped the capacity check entirely.
    const previous = Atomics.sub(this.data, 0, 1);
    const length = previous - 1;
    CHECK: if (length < 0) {
      Atomics.add(this.data, 0, 1);
      throw new RangeError(
        `Pool capacity exceeded, please raise ${this.configParamName} above ${this.maxItems}`);
    }
    // see UnsharedPool.take: the mark must not outlive the region it points into
    if (this.data[0] < this.data[1]) Atomics.store(this.data, 1, this.data[0]);
    return this.data[length + HEADER_LENGTH];
  }

  return(id: number): void {
    DEBUG: if (this.length >= this.maxItems) {
      throw new InternalError('Internal error, returned entity ID exceeded pool capacity');
    }
    this.data[this.length + HEADER_LENGTH] = id;
    this.data[0] += 1;
  }

  mark(): void {
    this.data[1] = this.data[0];
  }

  peekSinceMark(index: number): number | void {
    const i = this.data[1] + index;
    if (i < this.data[0]) return this.data[i + HEADER_LENGTH];
  }

  refill(source: number[]): void {
    if (!source.length) return;
    const length = this.length;
    const newLength = length + source.length;
    DEBUG: if (newLength > this.maxItems) {
      throw new InternalError('Internal error, returned entity ID exceeded pool capacity');
    }
    this.data.set(source, length + HEADER_LENGTH);
    this.data[0] = newLength;
  }

  fillWithDescendingIntegers(first: number): void {
    const lowerBound = this.length + HEADER_LENGTH;
    for (let i = this.data.length - 1; i >= lowerBound; i--) {
      this.data[i] = first++;
    }
    this.data[0] = this.data.length - HEADER_LENGTH;
  }
}

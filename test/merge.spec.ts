import { merge } from '../src/merge';

describe('merge function', () => {
  it('should merge 3 sorted arrays correctly', () => {
    const c1 = [9, 7, 5];
    const c2 = [1, 3, 8];
    const c3 = [2, 4, 6];

    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it('should handle empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it('should handle duplicates', () => {
    const c1 = [5, 5, 3];
    const c2 = [1, 5];
    const c3 = [2, 5];

    expect(merge(c1, c2, c3)).toEqual([1, 2, 3, 5, 5, 5, 5]);
  });

  it('should handle single array', () => {
    expect(merge([3, 2, 1], [], [])).toEqual([1, 2, 3]);
  });
});
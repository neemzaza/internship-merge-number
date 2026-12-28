interface IMerge {
  (collection_1: number[], collection_2: number[], collection_3: number[]): number[];
}

export const merge: IMerge = (col1, col2, col3) => {
  const ans: number[] = [];

  let p1: number = 0;
  let p2: number = 0;
  let p3: number = col3.length - 1;

  while (p1 < col1.length || p2 < col2.length || p3 >= 0) {
    // we will make it to inf if it out of bound
    // for make sure that is not passing condition.

    const ansc1 = p1 < col1.length ? col1[p1] : Infinity;
    const ansc2 = p2 < col2.length ? col2[p2] : Infinity;
    const ansc3 = p3 >= 0 ? col3[p3] : Infinity;

    // col1 is the least
    if (ansc1 <= ansc2 && ansc1 <= ansc3) {
      ans.push(ansc1);
      p1 += 1;

      // col2 is the least
    } else if (ansc2 <= ansc1 && ansc2 <= ansc3) {
      ans.push(ansc2);
      p2 += 1;

      // col3 is the least
    } else if (ansc3 <= ansc1 && ansc3 <= ansc2) {
      ans.push(ansc3);
      p3 -= 1;
    }
  }

  return ans;
};

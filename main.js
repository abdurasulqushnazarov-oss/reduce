// 1-MASALA (Count same words in array)
const animals1R = [
  "dog",
  "chicken",
  "cat",
  "dog",
  "chicken",
  "chicken",
  "rabbit",
];
const animalCounts = animals1R.reduce((acc, curr) => {
  acc[curr] = (acc[curr] || 0) + 1;
  return acc;
}, {});

//====================================================================================================

// 2-MASALA (Sum of positive numbers)
const nums2R = [1, -4, 12, 0, -3, 29, -150];
const sum2R = nums2R.reduce((acc, curr) => (curr > 0 ? acc + curr : acc), 0);

//====================================================================================================

// 3-MASALA (Remove duplicates - Keep first)
const dups3R = [1, 2, 2, 3, 4, 4, 5];
const unique3R = dups3R.reduce((acc, curr) => {
  if (!acc.includes(curr)) acc.push(curr);
  return acc;
}, []);

//====================================================================================================

// 4-MASALA (Sum of all product prices)
const totalSum4R = products.reduce((acc, curr) => acc + curr.price, 0);

//====================================================================================================

// 5-MASALA (Average percent of pupils)
const pupils5R = [
  { name: "Elbek", protcent: 95 },
  { name: "Zafar", protcent: 78 },
];
const avg5R = pupils5R.reduce(
  (acc, curr, _, arr) => acc + curr.protcent / arr.length,
  0,
);

//====================================================================================================

// 6-MASALA (Count passed and failed pupils)
const stats6R = pupils5R.reduce(
  (acc, curr) => {
    curr.protcent >= 70 ? acc.passed++ : acc.failed++;
    return acc;
  },
  { passed: 0, failed: 0 },
);

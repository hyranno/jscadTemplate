// src/main.ts
import { primitives, booleans } from '@jscad/modeling';

const { cuboid, cylinder } = primitives;
const { subtract } = booleans;

export const main = () => {
  const cube = cuboid({ size: [10, 10, 10] });
  const hole = cylinder({ radius: 3, height: 12 });

  return subtract(cube, hole);
};

// B2B 产品内容统一聚合入口
// 按批次拆分为 business / school / everyday 等独立模块，由 catalog.ts 统一合并

import type { PilotProductContent } from './types';
import { businessProductContent } from './business';
import { schoolProductContent } from './school';
import { everydayProductContent } from './everyday';

export * from './types';

export const B2B_PRODUCT_CONTENT: PilotProductContent[] = [
  ...businessProductContent,
  ...schoolProductContent,
  ...everydayProductContent,
];

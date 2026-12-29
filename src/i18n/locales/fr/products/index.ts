import type { FrenchProductOverlay } from '../../../types';
import businessProductOverlays from './business';
import schoolProductOverlays from './school';
import everydayProductOverlays from './everyday';

export const FR_PRODUCT_OVERLAYS: Record<string, FrenchProductOverlay> = {
  ...businessProductOverlays,
  ...schoolProductOverlays,
  ...everydayProductOverlays,
};

export { businessProductOverlays, schoolProductOverlays, everydayProductOverlays };
export default FR_PRODUCT_OVERLAYS;

import type { GermanProductOverlay } from '../../../types';
import businessProductOverlays from './business';
import schoolProductOverlays from './school';
import everydayProductOverlays from './everyday';

export const DE_PRODUCT_OVERLAYS: Record<string, GermanProductOverlay> = {
  ...businessProductOverlays,
  ...schoolProductOverlays,
  ...everydayProductOverlays,
};

export { businessProductOverlays, schoolProductOverlays, everydayProductOverlays };
export default DE_PRODUCT_OVERLAYS;

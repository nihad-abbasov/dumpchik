import type { CoverId } from "@/lib/covers";
import {
  OCCASIONS,
  ORDER_COVERS,
  PHOTO_COUNTS,
  type OccasionId,
  type PhotoCountId,
} from "@/lib/order-config";
import { ORDER_DRAFT_KEY } from "@/lib/storage";

export type OrderDraft = {
  step: number;
  occasionId: OccasionId | null;
  details: Record<string, string>;
  titleOverride: string | null;
  coverId: CoverId;
  photoId: PhotoCountId | null;
  contactName: string;
  phone: string;
  gift: boolean;
  giftNote: string;
};

const OCCASION_IDS = new Set<string>(OCCASIONS.map((item) => item.id));

export function readOrderDraft(): OrderDraft | null {
  try {
    const raw = localStorage.getItem(ORDER_DRAFT_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as Partial<OrderDraft>;
    if (data.occasionId && !OCCASION_IDS.has(data.occasionId)) return null;
    if (!data.coverId || !ORDER_COVERS.some((item) => item.id === data.coverId)) return null;
    const photoId =
      data.photoId && PHOTO_COUNTS.some((item) => item.id === data.photoId) ? data.photoId : null;
    const step = data.step === 1 || data.step === 2 ? data.step : 0;
    return {
      step,
      occasionId: data.occasionId ?? null,
      details: data.details && typeof data.details === "object" ? data.details : {},
      titleOverride: typeof data.titleOverride === "string" ? data.titleOverride : null,
      coverId: data.coverId,
      photoId,
      contactName: typeof data.contactName === "string" ? data.contactName : "",
      phone: typeof data.phone === "string" ? data.phone : "",
      gift: Boolean(data.gift),
      giftNote: typeof data.giftNote === "string" ? data.giftNote : "",
    };
  } catch {
    return null;
  }
}

export function writeOrderDraft(draft: OrderDraft) {
  try {
    localStorage.setItem(ORDER_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // The browser can refuse storage. The form still works for this visit.
  }
}

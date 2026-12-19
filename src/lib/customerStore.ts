import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  FIELD_LIMITS,
  normalizeDocId,
  trimToLimit,
  type CurrencyCode,
  type LicenceType,
  type OrderStatus,
} from './validation';

export interface WishlistRecord {
  userId: string;
  productId: string;
  productSku: string;
  productName: string;
  category: string;
  addedAt?: Timestamp;
}

export interface OrderRecord {
  orderId: string;
  userId: string;
  productId: string;
  productSku: string;
  productName: string;
  licenceType: LicenceType;
  displayedPrice: number;
  displayedCurrency: CurrencyCode;
  status: OrderStatus;
  deliveryMethod: 'Secure Download Link' | 'WhatsApp File or Link';
  notes?: string;
  exchangeRateNote?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface DownloadEntitlementRecord {
  downloadId: string;
  userId: string;
  orderId: string;
  productId: string;
  productName: string;
  licenceType: string;
  status: 'Pending Storage Integration' | 'Ready' | 'Expired' | 'Revoked';
  downloadCount?: number;
  maxDownloads?: number;
  expiresAt?: Timestamp;
  createdAt?: Timestamp;
}

export async function listWishlist(uid: string): Promise<WishlistRecord[]> {
  const path = `users/${uid}/wishlist`;
  try {
    const q = query(collection(db, path), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as WishlistRecord)
      .sort((a, b) => (b.addedAt?.toMillis?.() ?? 0) - (a.addedAt?.toMillis?.() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addToWishlist(
  uid: string,
  item: { productId: string; productSku: string; productName: string; category: string }
): Promise<void> {
  const safeProductId = normalizeDocId(item.productId);
  const path = `users/${uid}/wishlist/${safeProductId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'wishlist', safeProductId), {
      userId: uid,
      productId: safeProductId,
      productSku: trimToLimit(item.productSku, FIELD_LIMITS.sku),
      productName: trimToLimit(item.productName, FIELD_LIMITS.productName),
      category: trimToLimit(item.category, FIELD_LIMITS.category),
      addedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeFromWishlist(uid: string, productId: string): Promise<void> {
  const safeProductId = normalizeDocId(productId);
  const path = `users/${uid}/wishlist/${safeProductId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'wishlist', safeProductId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function listOrders(uid: string): Promise<OrderRecord[]> {
  const path = `users/${uid}/orders`;
  try {
    const q = query(collection(db, path), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as OrderRecord)
      .sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createOrderInquiry(
  uid: string,
  input: {
    productId: string;
    productSku: string;
    productName: string;
    licenceType: LicenceType;
    displayedPrice: number;
    displayedCurrency: CurrencyCode;
    deliveryMethod: 'Secure Download Link' | 'WhatsApp File or Link';
    exchangeRateNote?: string;
    notes?: string;
  }
): Promise<string> {
  const randomSuffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  const orderId = normalizeDocId(`MTL-${Date.now().toString(36).toUpperCase()}-${randomSuffix}`);
  const path = `users/${uid}/orders/${orderId}`;
  const payload: Record<string, unknown> = {
    orderId,
    userId: uid,
    productId: normalizeDocId(input.productId),
    productSku: trimToLimit(input.productSku, FIELD_LIMITS.sku),
    productName: trimToLimit(input.productName, FIELD_LIMITS.productName),
    licenceType: input.licenceType,
    displayedPrice: Math.max(0, Number(input.displayedPrice) || 0),
    displayedCurrency: input.displayedCurrency,
    status: 'Inquiry Started',
    deliveryMethod: input.deliveryMethod,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (input.exchangeRateNote) {
    payload.exchangeRateNote = trimToLimit(input.exchangeRateNote, FIELD_LIMITS.exchangeRateNote);
  }
  if (input.notes) {
    payload.notes = trimToLimit(input.notes, FIELD_LIMITS.notes);
  }
  try {
    await setDoc(doc(db, 'users', uid, 'orders', orderId), payload);
    return orderId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function cancelOrderInquiry(uid: string, orderId: string, notes?: string): Promise<void> {
  const safeOrderId = normalizeDocId(orderId);
  const path = `users/${uid}/orders/${safeOrderId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'orders', safeOrderId), {
      status: 'Cancelled',
      notes: trimToLimit(notes || 'Cancelled by customer prior to payment confirmation.', FIELD_LIMITS.notes),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function updateOrderNotes(uid: string, orderId: string, notes: string): Promise<void> {
  const safeOrderId = normalizeDocId(orderId);
  const path = `users/${uid}/orders/${safeOrderId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'orders', safeOrderId), {
      notes: trimToLimit(notes, FIELD_LIMITS.notes),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function listDownloadEntitlements(uid: string): Promise<DownloadEntitlementRecord[]> {
  const path = `users/${uid}/downloads`;
  try {
    const q = query(collection(db, path), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as DownloadEntitlementRecord)
      .sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export function formatFirestoreDate(ts?: Timestamp | Date | string): string {
  if (!ts) return 'Pending';
  if (typeof ts === 'string') return ts;
  const date = ts instanceof Date ? ts : typeof ts.toDate === 'function' ? ts.toDate() : null;
  if (!date) return 'Pending';
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

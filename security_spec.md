# MONTRILOGE Firestore Security Specification

## 1. Data Invariants
1. All user-scoped collections (`/users/{userId}`, `wishlist`, `orders`, `downloads`) are strictly private to the owning verified Google user (`request.auth.uid == userId && request.auth.token.email_verified == true`).
2. Zero blanket reads or public list queries exist anywhere in the ruleset.
3. No client may create or mutate a `DownloadEntitlement` document — delivery entitlements are granted only after manual payment verification via backend/operator console.
4. When creating a `CustomerOrder`, `status` MUST equal `'Inquiry Started'`. Clients cannot self-confirm payment or mark an order `'Delivered'`.
5. Terminal order states (`'Delivered'`, `'Cancelled'`) are immutable from the client SDK.
6. Document IDs must match `^[a-zA-Z0-9_\\-]+$` and have length `<= 128`.
7. Timestamps (`createdAt`, `updatedAt`, `addedAt`) must equal `request.time`.

## 2. Dirty Dozen Adversarial Payloads
1. **Unauthenticated read of `/users/u1`**: Denied by `isOwner()`.
2. **Cross-user get `/users/u2/orders/o1` as `u1`**: Denied by `userId == request.auth.uid`.
3. **Unverified email write to `/users/u1`**: Denied by `email_verified == true`.
4. **Shadow field injection on profile create (`{ ..., isAdmin: true }`)**: Denied by `keys().hasOnly(...)`.
5. **Order state shortcutting on create (`status: 'Payment Confirmed'`)**: Denied by `incoming().status == 'Inquiry Started'`.
6. **Order status escalation on update (`'Inquiry Started' -> 'Delivered'`)**: Denied by update action allowing only `'Cancelled'`.
7. **Mutating a terminal `'Cancelled'` order**: Denied by terminal state lock.
8. **Client-forged timestamp (`createdAt: '2020-01-01'`)**: Denied by `== request.time`.
9. **ID poisoning (`orderId` of 500 chars with spaces)**: Denied by `isValidId()`.
10. **Client creation of `/users/u1/downloads/d1`**: Denied by `allow write: if false`.
11. **Value poisoning (`displayedPrice: -100` or string)**: Denied by `is number && >= 0 && <= 100000000`.
12. **Blanket list query on `/users` collection**: Denied (no `allow list` on `/users`).

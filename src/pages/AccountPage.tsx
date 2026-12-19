import { useEffect, useState } from 'react';
import { Link, NavLink, useParams } from 'react-router-dom';
import { ExternalLink, LogOut, ShieldCheck, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import {
  cancelOrderInquiry,
  formatFirestoreDate,
  listDownloadEntitlements,
  listOrders,
  listWishlist,
  removeFromWishlist,
  type DownloadEntitlementRecord,
  type OrderRecord,
  type WishlistRecord,
} from '../lib/customerStore';
import { SUPPORTED_CURRENCIES, type CurrencyCode } from '../lib/validation';
import { formatCurrency } from '../lib/currency';
import { buildWhatsAppUrl } from '../data/brand';
import { getProductById } from '../data/products';
import { useSeo } from '../hooks/useSeo';

type AccountTab = 'dashboard' | 'orders' | 'downloads' | 'wishlist' | 'settings';

export function AccountPage() {
  const { section } = useParams<{ section?: string }>();
  const activeTab: AccountTab =
    section === 'orders' ||
    section === 'downloads' ||
    section === 'wishlist' ||
    section === 'settings'
      ? section
      : 'dashboard';

  useSeo({
    title: 'Customer Account',
    description: 'Private MONTRILOGE customer dashboard, order inquiries, wishlist, download library, and profile settings.',
    noIndex: true,
  });

  const { user, profile, authReady, authLoading, authError, isConfigured, signInWithGoogle, signOut, updateProfileFields } = useAuth();

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [wishlist, setWishlist] = useState<WishlistRecord[]>([]);
  const [downloads, setDownloads] = useState<DownloadEntitlementRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const [displayName, setDisplayName] = useState('');
  const [company, setCompany] = useState('');
  const [country, setCountry] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [preferredCurrency, setPreferredCurrency] = useState<CurrencyCode>('USD');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || '');
      setCompany(profile.company || '');
      setCountry(profile.country || '');
      setWhatsappNumber(profile.whatsappNumber || '');
      setPreferredCurrency(profile.preferredCurrency || 'USD');
    }
  }, [profile]);

  const refreshAccountData = async (uid: string) => {
    setLoadingData(true);
    try {
      const [ord, wish, dl] = await Promise.all([
        listOrders(uid),
        listWishlist(uid),
        listDownloadEntitlements(uid),
      ]);
      setOrders(ord);
      setWishlist(wish);
      setDownloads(dl);
    } catch {
      setActionMessage('Unable to load some account records right now.');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (!authReady || !user) return;
    void refreshAccountData(user.uid);
  }, [authReady, user]);

  if (!authReady) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 py-24 text-center text-sm text-[#9996A2]">
        Verifying session...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-[1280px] mx-auto px-6 py-20 lg:py-28">
        <div className="max-w-lg mx-auto border border-white/10 bg-[#121419] p-8 sm:p-10 space-y-6">
          <div>
            <p className="text-xs text-[#9996A2] mb-2">Customer Account</p>
            <h1 className="text-3xl font-semibold text-white mb-3">Sign in with Google</h1>
            <p className="text-sm text-[#9996A2] leading-relaxed">
              Guests can browse the entire website freely. Signing in with Google is required to
              record product order inquiries, save wishlist items, and view future verified
              download entitlements.
            </p>
          </div>

          {!isConfigured && (
            <div className="p-4 border border-white/15 bg-[#17191E] text-xs text-[#D0D1D0]">
              Google Sign-In / Firebase credentials are not configured in this environment.
            </div>
          )}

          {authError && (
            <p role="alert" className="p-3 border border-white/20 bg-[#1B1E26] text-xs text-[#D0D1D0]">
              {authError}
            </p>
          )}

          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            disabled={authLoading || !isConfigured}
            className="w-full py-3 px-5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {authLoading ? 'Opening Google Sign-In...' : 'Continue with Google'}
          </button>

          <p className="text-xs text-[#55565F] leading-relaxed">
            Authentication is powered by Firebase Google Sign-In. No passwords or email OTP flows
            are collected on this site.
          </p>
        </div>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    setActionMessage(null);
    try {
      await updateProfileFields({
        displayName,
        company,
        country,
        whatsappNumber,
        preferredCurrency,
      });
      setActionMessage('Profile settings saved.');
    } catch {
      setActionMessage('Could not save profile changes. Please try again.');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    setActionMessage(null);
    try {
      await cancelOrderInquiry(user.uid, orderId);
      setActionMessage(`Order ${orderId} marked Cancelled.`);
      await refreshAccountData(user.uid);
    } catch {
      setActionMessage('Unable to cancel this order inquiry.');
    }
  };

  const handleRemoveWishlist = async (productId: string) => {
    try {
      await removeFromWishlist(user.uid, productId);
      setWishlist((prev) => prev.filter((item) => item.productId !== productId));
    } catch {
      setActionMessage('Unable to remove wishlist item.');
    }
  };

  const navItems: { to: string; label: string; tab: AccountTab }[] = [
    { to: '/account', label: 'Dashboard', tab: 'dashboard' },
    { to: '/account/orders', label: 'Order History', tab: 'orders' },
    { to: '/account/downloads', label: 'Download Library', tab: 'downloads' },
    { to: '/account/wishlist', label: 'Wishlist', tab: 'wishlist' },
    { to: '/account/settings', label: 'Profile Settings', tab: 'settings' },
  ];

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-14 lg:py-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-white/10 mb-8">
        <div>
          <p className="text-xs text-[#9996A2] mb-1">Private Customer Account</p>
          <h1 className="text-3xl font-semibold text-white">
            {profile?.displayName || user.displayName || 'Customer'}
          </h1>
          <p className="text-xs text-[#9996A2] mt-1">{user.email}</p>
        </div>
        <button
          type="button"
          onClick={() => void signOut()}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors w-fit cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 mb-10 border-b border-white/10 pb-4">
        {navItems.map((item) => (
          <NavLink
            key={item.tab}
            to={item.to}
            end={item.tab === 'dashboard'}
            className={({ isActive }) =>
              `px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-[#287BFF] text-white'
                  : 'text-[#9996A2] hover:text-white border border-white/10'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      {actionMessage && (
        <div className="mb-6 p-3.5 border border-white/15 bg-[#121419] text-xs text-[#D0D1D0]">
          {actionMessage}
        </div>
      )}

      {loadingData ? (
        <p className="text-sm text-[#9996A2]">Loading account records...</p>
      ) : (
        <>
          {activeTab === 'dashboard' && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <Link to="/account/orders" className="p-6 border border-white/10 bg-[#121419] hover:border-[#287BFF]/50 transition-colors">
                  <p className="text-xs text-[#9996A2] mb-2">Order Inquiries</p>
                  <p className="text-3xl font-mono text-white tabular-nums">{orders.length}</p>
                </Link>
                <Link to="/account/wishlist" className="p-6 border border-white/10 bg-[#121419] hover:border-[#287BFF]/50 transition-colors">
                  <p className="text-xs text-[#9996A2] mb-2">Saved Wishlist Items</p>
                  <p className="text-3xl font-mono text-white tabular-nums">{wishlist.length}</p>
                </Link>
                <Link to="/account/downloads" className="p-6 border border-white/10 bg-[#121419] hover:border-[#287BFF]/50 transition-colors">
                  <p className="text-xs text-[#9996A2] mb-2">Verified Downloads</p>
                  <p className="text-3xl font-mono text-white tabular-nums">{downloads.length}</p>
                </Link>
              </div>

              <div className="p-6 border border-white/10 bg-[#121419] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-semibold text-white mb-1">Manual Payment & Delivery Workflow</h2>
                  <p className="text-sm text-[#9996A2] max-w-2xl">
                    Orders start as inquiries and move forward only after manual confirmation via
                    WhatsApp and verified payment.
                  </p>
                </div>
                <Link
                  to="/store"
                  className="px-5 py-2.5 text-xs font-medium bg-[#287BFF] text-white whitespace-nowrap shrink-0 w-fit"
                >
                  Browse Store
                </Link>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white mb-4">Order History</h2>
              {orders.length === 0 ? (
                <div className="p-10 border border-white/10 bg-[#121419] text-center">
                  <p className="text-sm text-[#9996A2] mb-4">You have not started any product order inquiries yet.</p>
                  <Link to="/store" className="px-4 py-2 text-xs font-medium bg-[#287BFF] text-white">
                    Explore Digital Products
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => {
                    const waFollowup = buildWhatsAppUrl(
                      `Hello MONTRILOGE, following up on Order Ref ${order.orderId} (${order.productName}, ${order.licenceType}, displayed ${formatCurrency(order.displayedPrice, order.displayedCurrency)}).`
                    );
                    return (
                      <div key={order.orderId} className="p-6 border border-white/10 bg-[#121419] space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-mono text-[#9996A2] tabular-nums">
                              {order.orderId} · {formatFirestoreDate(order.createdAt)}
                            </p>
                            <h3 className="text-lg font-semibold text-white mt-1">{order.productName}</h3>
                          </div>
                          <span className="text-xs font-medium text-[#D0D1D0] border border-white/15 px-3 py-1 w-fit">
                            {order.status}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-[#9996A2] pt-3 border-t border-white/10">
                          <div>
                            <p>SKU</p>
                            <p className="text-white font-mono mt-0.5">{order.productSku}</p>
                          </div>
                          <div>
                            <p>Licence</p>
                            <p className="text-white mt-0.5">{order.licenceType}</p>
                          </div>
                          <div>
                            <p>Displayed Price</p>
                            <p className="text-white font-mono tabular-nums mt-0.5">
                              {formatCurrency(order.displayedPrice, order.displayedCurrency)} ({order.displayedCurrency})
                            </p>
                          </div>
                          <div>
                            <p>Delivery</p>
                            <p className="text-white mt-0.5">{order.deliveryMethod}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-3 pt-2">
                          <a
                            href={waFollowup}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs bg-[#287BFF] text-white"
                          >
                            <span>Follow Up on WhatsApp</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                          {order.status === 'Inquiry Started' && (
                            <button
                              type="button"
                              onClick={() => void handleCancelOrder(order.orderId)}
                              className="px-4 py-2 text-xs border border-white/20 text-[#9996A2] hover:text-white cursor-pointer"
                            >
                              Cancel Inquiry
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'downloads' && (
            <div className="space-y-6">
              <div className="p-6 border border-white/10 bg-[#121419] flex gap-4 items-start">
                <ShieldCheck className="w-5 h-5 text-[#287BFF] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <h2 className="text-base font-semibold text-white">Protected Download Architecture</h2>
                  <p className="text-sm text-[#9996A2] leading-relaxed">
                    Download entitlements in Firestore are strictly read-only for customers and can
                    only be granted after manual payment verification. Automated expiring signed
                    file URLs require connecting private cloud file storage (such as Firebase
                    Storage or Cloudflare R2 with server-side signing) once live product files are
                    uploaded. Verified deliveries may also be provided directly via WhatsApp.
                  </p>
                </div>
              </div>

              {downloads.length === 0 ? (
                <div className="p-10 border border-white/10 bg-[#121419] text-center">
                  <p className="text-sm text-[#9996A2]">No verified downloads available for this account yet.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {downloads.map((dl) => (
                    <div key={dl.downloadId} className="p-5 border border-white/10 bg-[#121419] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-mono text-[#9996A2]">{dl.orderId} · {dl.licenceType}</p>
                        <h3 className="text-base font-semibold text-white">{dl.productName}</h3>
                      </div>
                      <span className="text-xs text-[#D0D1D0]">{dl.status}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-white mb-4">Saved Wishlist</h2>
              {wishlist.length === 0 ? (
                <div className="p-10 border border-white/10 bg-[#121419] text-center">
                  <p className="text-sm text-[#9996A2] mb-4">No saved products yet.</p>
                  <Link to="/store" className="px-4 py-2 text-xs font-medium bg-[#287BFF] text-white">
                    Browse Store
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {wishlist.map((item) => {
                    const catalogProduct = getProductById(item.productId);
                    return (
                      <div key={item.productId} className="p-5 border border-white/10 bg-[#121419] flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <p className="text-xs text-[#9996A2]">{item.category} · {item.productSku}</p>
                          <Link
                            to={catalogProduct ? `/store/${catalogProduct.slug}` : '/store'}
                            className="text-base font-semibold text-white hover:text-[#287BFF] truncate block"
                          >
                            {item.productName}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleRemoveWishlist(item.productId)}
                          aria-label={`Remove ${item.productName} from wishlist`}
                          className="p-2 text-[#9996A2] hover:text-white border border-white/10 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'settings' && (
            <form onSubmit={handleSaveProfile} className="max-w-xl space-y-5 border border-white/10 bg-[#121419] p-7">
              <h2 className="text-xl font-semibold text-white">Profile Settings</h2>
              <div>
                <label htmlFor="prof-name" className="block text-xs text-[#9996A2] mb-1.5">Display Name</label>
                <input
                  id="prof-name"
                  type="text"
                  required
                  maxLength={100}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white focus:border-[#287BFF]"
                />
              </div>
              <div>
                <label htmlFor="prof-company" className="block text-xs text-[#9996A2] mb-1.5">Company or Brand (Optional)</label>
                <input
                  id="prof-company"
                  type="text"
                  maxLength={120}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white focus:border-[#287BFF]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prof-country" className="block text-xs text-[#9996A2] mb-1.5">Country (Optional)</label>
                  <input
                    id="prof-country"
                    type="text"
                    maxLength={80}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white focus:border-[#287BFF]"
                  />
                </div>
                <div>
                  <label htmlFor="prof-wa" className="block text-xs text-[#9996A2] mb-1.5">WhatsApp Number (Optional)</label>
                  <input
                    id="prof-wa"
                    type="tel"
                    maxLength={30}
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white focus:border-[#287BFF]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="prof-curr" className="block text-xs text-[#9996A2] mb-1.5">Preferred Display Currency</label>
                <select
                  id="prof-curr"
                  value={preferredCurrency}
                  onChange={(e) => setPreferredCurrency(e.target.value as CurrencyCode)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#090A0C] border border-white/15 text-white font-mono focus:border-[#287BFF]"
                >
                  {SUPPORTED_CURRENCIES.map((code) => (
                    <option key={code} value={code}>{code}</option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="px-6 py-2.5 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          )}
        </>
      )}
    </div>
  );
}

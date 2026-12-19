import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, Check, ExternalLink, MessageCircle } from 'lucide-react';
import { getProductBySlug } from '../data/products';
import { ProductVisual } from '../components/ProductVisual';
import { CurrencySelector } from '../components/CurrencySelector';
import { CURRENCY_RATE_SOURCE, CURRENCY_RATE_UPDATED, formatCurrency, resolveProductPrice } from '../lib/currency';
import { useCurrency } from '../contexts/CurrencyContext';
import { useAuth } from '../contexts/AuthContext';
import { addToWishlist, createOrderInquiry, listWishlist, removeFromWishlist } from '../lib/customerStore';
import { buildWhatsAppUrl } from '../data/brand';
import { useSeo } from '../hooks/useSeo';
import { NotFoundPage } from './NotFoundPage';

export function ProductDetailPage() {
  const { slug = '' } = useParams();
  const product = getProductBySlug(slug);
  const { currency } = useCurrency();
  const { user, signInWithGoogle } = useAuth();

  const [selectedLicenceIdx, setSelectedLicenceIdx] = useState(0);
  const [savedInWishlist, setSavedInWishlist] = useState(false);
  const [wishlistBusy, setWishlistBusy] = useState(false);
  const [orderBusy, setOrderBusy] = useState(false);
  const [orderCreated, setOrderCreated] = useState<{ orderId: string; waUrl: string } | null>(null);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  useSeo({
    title: product ? product.name : 'Product Not Found',
    description: product ? product.shortDescription : 'Digital product not found.',
    noIndex: !product,
  });

  useEffect(() => {
    setSelectedLicenceIdx(0);
    setOrderCreated(null);
    setFeedbackError(null);
  }, [slug]);

  useEffect(() => {
    if (!user || !product) {
      setSavedInWishlist(false);
      return;
    }
    let active = true;
    listWishlist(user.uid)
      .then((items) => {
        if (active) setSavedInWishlist(items.some((i) => i.productId === product.id));
      })
      .catch(() => {
        // Non-blocking UI lookup
      });
    return () => {
      active = false;
    };
  }, [user, product]);

  if (!product) return <NotFoundPage />;

  const licence = product.licences[selectedLicenceIdx] || product.licences[0];
  const baseResolved = resolveProductPrice(product.basePriceUsd, currency, product.manualPrices);
  const finalAmount = Math.round(baseResolved.amount * licence.priceMultiplier);
  const finalFormatted = formatCurrency(finalAmount, currency);

  const handleToggleWishlist = async () => {
    setFeedbackError(null);
    if (!user) {
      await signInWithGoogle();
      return;
    }
    setWishlistBusy(true);
    try {
      if (savedInWishlist) {
        await removeFromWishlist(user.uid, product.id);
        setSavedInWishlist(false);
      } else {
        await addToWishlist(user.uid, {
          productId: product.id,
          productSku: product.sku,
          productName: product.name,
          category: product.category,
        });
        setSavedInWishlist(true);
      }
    } catch {
      setFeedbackError('Could not update your wishlist right now. Please try again.');
    } finally {
      setWishlistBusy(false);
    }
  };

  const handleOrderViaWhatsApp = async () => {
    setFeedbackError(null);
    if (!user) {
      const signedIn = await signInWithGoogle();
      if (!signedIn) return;
      // Wait for user to confirm next click once profile is hydrated
      setFeedbackError('Signed in with Google. Click "Order via WhatsApp" again to log your inquiry.');
      return;
    }

    setOrderBusy(true);
    try {
      const exchangeNote = baseResolved.isManual
        ? `Manual ${currency} list price (subject to final confirmation)`
        : `${CURRENCY_RATE_SOURCE} (${CURRENCY_RATE_UPDATED})`;

      const orderId = await createOrderInquiry(user.uid, {
        productId: product.id,
        productSku: product.sku,
        productName: product.name,
        licenceType: licence.type,
        displayedPrice: finalAmount,
        displayedCurrency: currency,
        deliveryMethod: product.deliveryMethod,
        exchangeRateNote: exchangeNote,
      });

      const message = [
        `Hello MONTRILOGE, I would like to start an order inquiry:`,
        `Order Ref: ${orderId}`,
        `Product: ${product.name}`,
        `SKU / ID: ${product.sku}`,
        `Selected Licence: ${licence.type}`,
        `Displayed Price: ${finalFormatted} (${currency}) — indicative pending manual confirmation`,
        `Delivery Preference: ${product.deliveryMethod}`,
        `Account Email: ${user.email || 'Verified Google Account'}`,
        ``,
        `Please confirm availability, final amount, and payment instructions.`,
      ].join('\n');

      const waUrl = buildWhatsAppUrl(message);
      setOrderCreated({ orderId, waUrl });
    } catch {
      setFeedbackError('Could not record your order inquiry. Ensure your Google email is verified and try again.');
    } finally {
      setOrderBusy(false);
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-14 lg:py-20">
      <Link
        to="/store"
        className="inline-flex items-center gap-2 text-xs text-[#9996A2] hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Store</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-white/10">
        {/* Left: Preview */}
        <div className="lg:col-span-7 space-y-4">
          <ProductVisual product={product} />
          <p className="text-xs text-[#9996A2]">
            Notice: This is a {product.availabilityStatus.toLowerCase()}. Actual deliverable archives
            and verified creator licence terms must be confirmed before making payment.
          </p>
        </div>

        {/* Right: Contiguous purchase & licensing module */}
        <div className="lg:col-span-5 border border-white/10 bg-[#121419] p-7 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-3 text-xs text-[#9996A2] mb-2">
              <span>{product.category}</span>
              <span className="font-mono tabular-nums">{product.sku}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-white mb-3">{product.name}</h1>
            <p className="text-sm text-[#9996A2] leading-relaxed">{product.shortDescription}</p>
          </div>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-2xl font-mono font-semibold text-white tabular-nums">
                {finalFormatted}
              </p>
              <p className="text-[11px] text-[#9996A2]">
                {baseResolved.isManual
                  ? `Listed in ${currency} (confirm manually)`
                  : `Indicative conversion · ${CURRENCY_RATE_UPDATED}`}
              </p>
            </div>
            <CurrencySelector compact />
          </div>

          {/* Licence selection */}
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-white">Select Licence Option</p>
            <div className="space-y-2">
              {product.licences.map((opt, idx) => (
                <button
                  key={opt.type}
                  type="button"
                  onClick={() => {
                    setSelectedLicenceIdx(idx);
                    setOrderCreated(null);
                  }}
                  className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                    selectedLicenceIdx === idx
                      ? 'border-[#287BFF] bg-[#181C26]'
                      : 'border-white/10 bg-[#0F1116] hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-white mb-1">
                    <span>{opt.type}</span>
                    <span className="font-mono tabular-nums">
                      {formatCurrency(Math.round(baseResolved.amount * opt.priceMultiplier), currency)}
                    </span>
                  </div>
                  <p className="text-xs text-[#9996A2]">{opt.summary}</p>
                </button>
              ))}
            </div>
          </div>

          {feedbackError && (
            <p role="alert" className="text-xs text-[#D0D1D0] border border-white/20 bg-[#1B1E26] p-3">
              {feedbackError}
            </p>
          )}

          {orderCreated ? (
            <div className="border border-[#287BFF]/50 bg-[#141926] p-4 space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium text-white">
                <Check className="w-4 h-4 text-[#287BFF]" aria-hidden="true" />
                <span>Inquiry Logged: {orderCreated.orderId}</span>
              </div>
              <p className="text-xs text-[#9996A2] leading-relaxed">
                Status is <strong className="text-white">Inquiry Started</strong> (not paid or
                confirmed yet). Open WhatsApp below, review the prefilled details, and send your
                message to complete the manual confirmation step.
              </p>
              <a
                href={orderCreated.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Open Prefilled WhatsApp Message</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                to="/account/orders"
                className="block text-center text-xs text-[#D0D1D0] hover:text-white underline"
              >
                View Order History in Account
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleOrderViaWhatsApp}
                disabled={orderBusy}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#287BFF] text-white hover:bg-[#3B89FF] disabled:opacity-60 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>
                  {orderBusy
                    ? 'Preparing inquiry...'
                    : user
                      ? 'Order via WhatsApp'
                      : 'Sign In & Order via WhatsApp'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleToggleWishlist}
                disabled={wishlistBusy}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm border border-white/20 text-[#D0D1D0] hover:border-white/40 transition-colors cursor-pointer"
              >
                <Bookmark className="w-4 h-4" aria-hidden="true" />
                <span>{savedInWishlist ? 'Saved in Wishlist' : 'Save to Wishlist'}</span>
              </button>
              <p className="text-[11px] text-[#9996A2] leading-relaxed pt-1">
                No automatic payment is taken. Opening WhatsApp does not guarantee a message was
                sent—please review and press send.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Product Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-14 border-b border-white/10">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-white">Description & Included Files</h2>
          <p className="text-sm text-[#9996A2] leading-relaxed">{product.fullDescription}</p>
          <ul className="space-y-2 text-sm text-[#D0D1D0] pt-2">
            {product.includedFiles.map((file) => (
              <li key={file} className="pb-2 border-b border-white/5">{file}</li>
            ))}
          </ul>
        </div>

        <dl className="space-y-4 text-sm">
          {[
            ['File Format', product.fileFormat],
            ['Compatibility', product.compatibility],
            ['System Requirements', product.systemRequirements],
            ['Update Policy', product.updatePolicy],
            ['Delivery Method', product.deliveryMethod],
            ['Creator / Rights', product.creatorRights],
          ].map(([label, val]) => (
            <div key={label} className="pb-3 border-b border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="text-[#9996A2]">{label}</dt>
              <dd className="sm:col-span-2 text-[#D0D1D0]">{val}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="pt-12 flex flex-wrap gap-6 text-xs text-[#9996A2]">
        <Link to="/legal/licence" className="hover:text-white underline">Licence & Usage Policy</Link>
        <Link to="/legal/refunds" className="hover:text-white underline">Refund & Replacement Policy</Link>
        <Link to="/legal/delivery" className="hover:text-white underline">Delivery Policy</Link>
      </div>
    </div>
  );
}

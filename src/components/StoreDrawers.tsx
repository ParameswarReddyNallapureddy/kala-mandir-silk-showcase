import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Heart, CheckCircle2, MapPin, Calendar } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/catalog';

export function StoreDrawers() {
  const {
    cart,
    wishlist,
    isBagOpen,
    isWishlistOpen,
    isStoreModalOpen,
    toast,
    cartTotal,
    setIsBagOpen,
    setIsWishlistOpen,
    setIsStoreModalOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    addToCart,
    toggleWishlist,
    showToast,
  } = useStore();

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  const handleCheckout = () => {
    setOrderPlaced(true);
    clearCart();
    window.setTimeout(() => {
      setOrderPlaced(false);
      setIsBagOpen(false);
      showToast('Thank you! Your Kala Mandir silk order request has been received.');
    }, 2000);
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSubmitted(true);
    window.setTimeout(() => {
      setBookingSubmitted(false);
      setIsStoreModalOpen(false);
      showToast('Private draping appointment confirmed at Kala Mandir.');
    }, 1800);
  };

  return (
    <>
      {/* Shopping Bag Drawer */}
      {isBagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#efe7df]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#6e1220]" />
                <h2 className="text-lg font-bold text-[#171210]">Your Silk Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsBagOpen(false)}
                aria-label="Close bag"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f5eee6] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#f2ebe3]">
              {orderPlaced ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <CheckCircle2 className="h-14 w-14 text-[#14533C] mb-3" />
                  <h3 className="text-xl font-bold text-[#171210]">Order Reserved</h3>
                  <p className="mt-2 text-sm text-[#6c5f58] max-w-xs">
                    Our Kanchipuram weave concierge will prepare your handloom silk parcel with a Silk Mark certificate.
                  </p>
                </div>
              ) : cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="h-12 w-12 text-[#d7c9bc] mb-3" />
                  <p className="text-base font-semibold text-[#2a1f1a]">Your bag is empty</p>
                  <p className="mt-1 text-xs text-[#7a6b63] max-w-xs">
                    Explore Try the Look, Pick a Silk, or The Rack to add handwoven Kanjivarams.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={`${item.id}-${item.size ?? 'std'}`}
                    className="flex items-center gap-3.5 py-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-16 rounded-lg border border-[#efe7df] bg-[#fdfaf6] object-contain p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      {item.category && (
                        <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8a7c74]">
                          {item.category}
                          {item.size ? ` · SIZE ${item.size}` : ''}
                        </p>
                      )}
                      <p className="text-sm font-semibold text-[#171210] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs font-bold text-[#6e1220] mt-0.5">
                        {formatINR(item.price)}
                      </p>

                      <div className="mt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1, item.size)}
                          aria-label="Decrease quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#dfd5cb] hover:border-[#6e1220] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-semibold w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1, item.size)}
                          aria-label="Increase quantity"
                          className="flex h-6 w-6 items-center justify-center rounded-full border border-[#dfd5cb] hover:border-[#6e1220] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id, item.size)}
                      aria-label={`Remove ${item.name}`}
                      className="text-[#9b8d85] hover:text-[#6e1220] p-1.5 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && !orderPlaced && (
              <div className="border-t border-[#efe7df] bg-[#fdfaf6] px-6 py-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-[#5c514b]">Estimated Subtotal</span>
                  <span className="text-xl font-bold text-[#171210]">
                    {formatINR(cartTotal)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCheckout}
                  className="w-full rounded-full bg-[#6e1220] hover:bg-[#851627] py-3 text-sm font-semibold text-white shadow-md transition cursor-pointer"
                >
                  Reserve Heirloom Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wishlist Drawer */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs">
          <div className="relative w-full max-w-md bg-white h-full flex flex-col justify-between shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#efe7df]">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-[#c6184c] fill-current" />
                <h2 className="text-lg font-bold text-[#171210]">Saved Silks</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f5eee6] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#f2ebe3]">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <Heart className="h-12 w-12 text-[#d7c9bc] mb-3" />
                  <p className="text-base font-semibold text-[#2a1f1a]">No saved silks yet</p>
                  <p className="mt-1 text-xs text-[#7a6b63] max-w-xs">
                    Tap the heart on any saree, blouse, or jewelry piece to save it here.
                  </p>
                </div>
              ) : (
                wishlist.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-3 py-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-18 w-14 rounded-lg border border-[#efe7df] bg-[#fdfaf6] object-contain p-1 shrink-0"
                      />
                      <div className="min-w-0">
                        {item.category && (
                          <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8a7c74]">
                            {item.category}
                          </p>
                        )}
                        <p className="text-sm font-semibold text-[#171210] truncate">
                          {item.name}
                        </p>
                        <p className="text-xs font-bold text-[#c89b4b] mt-0.5">
                          {formatINR(item.price)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            image: item.image,
                            category: item.category,
                          })
                        }
                        className="rounded-full bg-[#6e1220] hover:bg-[#851627] px-3 py-1.5 text-[11px] font-semibold text-white cursor-pointer"
                      >
                        Add to bag
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(item)}
                        aria-label="Remove from wishlist"
                        className="p-1.5 text-[#9b8d85] hover:text-[#6e1220] cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Visit the Store Modal */}
      {isStoreModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-white border border-[#e5d8c8] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsStoreModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f5eee6] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#c89b4b]">
              Kala Mandir Heritage Flagships
            </p>
            <h3 className="mt-1 text-2xl font-bold text-[#171210]">
              Visit the Store
            </h3>
            <p className="mt-1.5 text-xs text-[#6c5f58]">
              Experience handloom Kanjivaram drapes in person with our master stylists.
            </p>

            {bookingSubmitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-[#14533C] mx-auto mb-3" />
                <p className="text-lg font-bold text-[#171210]">Appointment Confirmed</p>
                <p className="text-xs text-[#6c5f58] mt-1">
                  We look forward to welcoming you with filter coffee and fresh jasmine.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <label className="flex items-start gap-2 rounded-xl border border-[#dfd5cb] p-3 cursor-pointer has-[:checked]:border-[#6e1220] has-[:checked]:bg-[#fdf7f8]">
                    <input type="radio" name="atelier" defaultChecked className="mt-0.5 accent-[#6e1220]" />
                    <span>
                      <span className="font-semibold text-[#171210] block">Kanchipuram</span>
                      <span className="text-[#7a6b63]">14 Sannadhi St</span>
                    </span>
                  </label>
                  <label className="flex items-start gap-2 rounded-xl border border-[#dfd5cb] p-3 cursor-pointer has-[:checked]:border-[#6e1220] has-[:checked]:bg-[#fdf7f8]">
                    <input type="radio" name="atelier" className="mt-0.5 accent-[#6e1220]" />
                    <span>
                      <span className="font-semibold text-[#171210] block">Chennai Mylapore</span>
                      <span className="text-[#7a6b63]">82 Luz Church Rd</span>
                    </span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-[#dfd5cb] px-3.5 py-2.5 text-sm focus:border-[#6e1220] focus:outline-none"
                  />
                  <div className="relative">
                    <Calendar className="h-4 w-4 text-[#8a7c74] absolute left-3 top-3" />
                    <input
                      type="date"
                      required
                      className="w-full rounded-xl border border-[#dfd5cb] pl-9 pr-3 py-2.5 text-sm focus:border-[#6e1220] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-[#7a6b63]">
                  <MapPin className="h-3.5 w-3.5 text-[#c89b4b]" />
                  <span>Complimentary bridal blouse measurement &amp; zari consultation included.</span>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#6e1220] hover:bg-[#851627] py-3 text-sm font-semibold text-white shadow-md transition cursor-pointer"
                >
                  Confirm Showroom Visit
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#1d110e] border border-[#dfb971]/45 px-5 py-3 text-xs font-medium text-[#faf3eb] shadow-2xl">
          <span className="h-2 w-2 rounded-full bg-[#dfb971]" />
          <span>{toast.text}</span>
        </div>
      )}
    </>
  );
}

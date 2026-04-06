'use client';

import { useState } from "react";
import { Trash2, Plus, Minus, ShoppingBag, Tag, Loader2, CheckCircle, XCircle } from "lucide-react";

// ===== TYPES =====
interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
}

// ===== MOCK CART DATA =====
const initialCart: CartItem[] = [
  { id: 1, name: "Handcrafted Jute Bag", price: 499, qty: 2, image: "🛍️" },
  { id: 2, name: "Macrame Wall Hanging", price: 899, qty: 1, image: "🎨" },
  { id: 3, name: "Ceramic Planter Set", price: 650, qty: 1, image: "🪴" },
];

type PaymentStatus = "idle" | "loading" | "success" | "failed";

// ===== RAZORPAY PAYMENT HANDLER =====
declare global {
  interface Window {
    Razorpay: any;
  }
}

const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-script")) return resolve(true);
    const script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>(initialCart);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>("idle");
  const [paymentId, setPaymentId] = useState("");

  // ===== CART CALCULATIONS =====
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 999 ? 0 : 79;
  const discountAmt = Math.round(subtotal * (discount / 100));
  const total = subtotal + shipping - discountAmt;

  // ===== CART ACTIONS =====
  const updateQty = (id: number, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase();
    if (code === "ARYAMA10") {
      setDiscount(10);
      setCouponMsg("✅ 10% discount applied!");
    } else if (code === "CRAFT20") {
      setDiscount(20);
      setCouponMsg("✅ 20% discount applied!");
    } else {
      setDiscount(0);
      setCouponMsg("❌ Invalid coupon code");
    }
  };

  // ===== RAZORPAY PAYMENT =====
  const handlePayment = async () => {
    if (cart.length === 0) return;

    setPaymentStatus("loading");

    try {
      // 1. Razorpay script load karo
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error("Razorpay script load failed");

      // 2. Backend se order create karo
      const orderRes = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          currency: "INR",
          receipt: `cart_${Date.now()}`,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.error || "Order creation failed");

      // 3. Razorpay checkout open karo
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Aryama Damcraft",
        description: "Handcrafted Products Purchase",
        order_id: orderData.orderId,
        // image: "/logo.png", // apna logo add kar sakte ho

        handler: async (response: any) => {
          try {
            // 4. Payment verify karo backend se
            const verifyRes = await fetch("/api/razorpay/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              setPaymentId(response.razorpay_payment_id);
              setPaymentStatus("success");
              setCart([]); // cart clear karo
            } else {
              setPaymentStatus("failed");
            }
          } catch {
            setPaymentStatus("failed");
          }
        },

        prefill: {
          name: "",
          email: "",
          contact: "",
        },

        theme: {
          color: "rgb(44,95,124)",
          backdrop_color: "rgba(0,0,0,0.6)",
        },

        modal: {
          ondismiss: () => {
            setPaymentStatus("idle");
          },
        },
      };

      const rzp = new window.Razorpay(options);

      rzp.on("payment.failed", () => {
        setPaymentStatus("failed");
      });

      rzp.open();
    } catch (error) {
      console.error("Payment error:", error);
      setPaymentStatus("failed");
    }
  };

  // ===== SUCCESS STATE =====
  if (paymentStatus === "success") {
    return (
      <section className="min-h-screen font-serif bg-white flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-[rgb(44,95,124)] mb-3">Payment Successful!</h2>
          <p className="text-gray-600 mb-2">Thank you for shopping with Aryama Damcraft 🎉</p>
          {paymentId && (
            <p className="text-xs text-gray-400 mb-8">Payment ID: <span className="font-mono">{paymentId}</span></p>
          )}
          <button
            onClick={() => { setPaymentStatus("idle"); setCart(initialCart); }}
            className="bg-[rgb(44,95,124)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[rgb(34,75,104)] transition-colors"
          >
            Continue Shopping
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen font-serif bg-white">

      {/* ===== HEADING ===== */}
      <div className="relative py-16 px-6 text-center">
        <div className="max-w-6xl mx-auto px-8 py-16 rounded-3xl bg-[rgb(44,95,124)] shadow-[0_30px_90px_rgba(44,95,124,0.5)]">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <ShoppingBag className="w-10 h-10" />
            Your Cart
          </h2>
          <p className="text-white text-lg opacity-90">
            Review your items and proceed to checkout
          </p>
        </div>
      </div>

      {/* ===== FAILED BANNER ===== */}
      {paymentStatus === "failed" && (
        <div className="max-w-7xl mx-auto px-6 mb-4">
          <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-5 py-4 text-red-700">
            <XCircle className="w-5 h-5 flex-shrink-0" />
            <p className="font-medium text-sm">Payment failed or was cancelled. Please try again.</p>
            <button onClick={() => setPaymentStatus("idle")} className="ml-auto text-xs underline">Dismiss</button>
          </div>
        </div>
      )}

      {/* ===== MAIN CONTENT ===== */}
      <div className="max-w-7xl mx-auto px-6 pb-24 grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* ===== CART ITEMS ===== */}
        <div className="lg:col-span-2 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-30" />
              <p className="text-xl font-medium">Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-5 bg-white border border-[rgb(44,95,124)] rounded-2xl p-5 shadow-sm"
              >
                {/* Emoji placeholder (replace with <Image> for real images) */}
                <div className="w-16 h-16 rounded-xl bg-[#f7f2ec] flex items-center justify-center text-3xl flex-shrink-0">
                  {item.image}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[rgb(44,95,124)] truncate">{item.name}</h3>
                  <p className="text-[#3b2a1a] font-bold mt-1">₹{item.price.toLocaleString("en-IN")}</p>
                </div>

                {/* Qty Controls */}
                <div className="flex items-center gap-2 border-2 border-[#c9b99a] rounded-lg overflow-hidden">
                  <button
                    onClick={() => updateQty(item.id, -1)}
                    className="px-3 py-2 hover:bg-[#f7f2ec] transition-colors"
                  >
                    <Minus className="w-3 h-3 text-[rgb(44,95,124)]" />
                  </button>
                  <span className="px-3 font-semibold text-sm text-[#1a1a1a]">{item.qty}</span>
                  <button
                    onClick={() => updateQty(item.id, 1)}
                    className="px-3 py-2 hover:bg-[#f7f2ec] transition-colors"
                  >
                    <Plus className="w-3 h-3 text-[rgb(44,95,124)]" />
                  </button>
                </div>

                {/* Item Total */}
                <p className="font-bold text-[#1a1a1a] w-20 text-right text-sm">
                  ₹{(item.price * item.qty).toLocaleString("en-IN")}
                </p>

                {/* Remove */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-400 hover:text-red-600 transition-colors ml-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* ===== ORDER SUMMARY ===== */}
        <div className="space-y-6">

          {/* Coupon */}
          <div className="bg-white border border-[rgb(44,95,124)] rounded-2xl p-6">
            <h3 className="font-semibold text-[rgb(44,95,124)] mb-4 flex items-center gap-2">
              <Tag className="w-4 h-4" /> Coupon Code
            </h3>
            <div className="flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter code"
                className="flex-1 border-2 border-[#c9b99a] rounded-lg px-3 py-2 text-sm text-[#1a1a1a] focus:outline-none focus:border-[rgb(44,95,124)]"
              />
              <button
                onClick={applyCoupon}
                className="bg-[rgb(44,95,124)] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-[rgb(34,75,104)] transition-colors"
              >
                Apply
              </button>
            </div>
            {couponMsg && (
              <p className={`text-xs mt-2 font-medium ${discount > 0 ? "text-green-600" : "text-red-500"}`}>
                {couponMsg}
              </p>
            )}
            <p className="text-xs text-gray-400 mt-2">Try: ARYAMA10 or CRAFT20</p>
          </div>

          {/* Price Breakdown */}
          <div className="bg-white border border-[rgb(44,95,124)] rounded-2xl p-6 space-y-4">
            <h3 className="font-semibold text-[rgb(44,95,124)] text-lg">Order Summary</h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-[#3b2a1a]">
                <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
                <span className="font-medium">₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between text-[#3b2a1a]">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-green-600 font-medium" : "font-medium"}>
                  {shipping === 0 ? "FREE" : `₹${shipping}`}
                </span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({discount}%)</span>
                  <span>- ₹{discountAmt.toLocaleString("en-IN")}</span>
                </div>
              )}
              {shipping > 0 && (
                <p className="text-xs text-gray-400">Free shipping on orders above ₹999</p>
              )}
            </div>

            <div className="border-t border-[#e6cfa7] pt-4 flex justify-between items-center">
              <span className="font-bold text-[rgb(44,95,124)] text-lg">Total</span>
              <span className="font-bold text-[rgb(44,95,124)] text-2xl">
                ₹{total.toLocaleString("en-IN")}
              </span>
            </div>

            {/* PAY BUTTON */}
            <button
              onClick={handlePayment}
              disabled={paymentStatus === "loading" || cart.length === 0}
              className="w-full bg-[rgb(44,95,124)] hover:bg-[rgb(34,75,104)] text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-colors disabled:opacity-60 shadow-lg shadow-[rgba(44,95,124,0.4)]"
            >
              {paymentStatus === "loading" ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  {/* Razorpay Logo */}
                  <svg width="20" height="20" viewBox="0 0 245 245" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0h245v245H0z" fill="none"/>
                    <path d="M68.4 177.2L95.8 68h55.7c19.6 0 30.9 9.8 30.9 26.2 0 22.3-15.8 38.7-39.2 38.7h-27.6l-8.4 44.3H68.4zm58.2-65.5h18.2c9.2 0 14.2-5.2 14.2-13.4 0-5.7-3.6-8.9-10.4-8.9h-17.2l-4.8 22.3z" fill="white"/>
                  </svg>
                  Pay ₹{total.toLocaleString("en-IN")}
                </>
              )}
            </button>

            {/* Payment badges */}
            <div className="flex items-center justify-center gap-4 pt-2">
              <span className="text-xs text-gray-400">Secured by</span>
              <span className="text-xs font-bold text-[rgb(44,95,124)]">Razorpay</span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-400">UPI • Cards • NetBanking</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
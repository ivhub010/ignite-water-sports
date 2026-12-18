"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { DirhamIcon } from "dirham/react";
import "dirham/css";
import products from "../shop/products.json";
import {
    CART_KEY,
    CART_EVENT,
    MAX_QUANTITY,
    cartItemKey,
    readCart,
    updateCartQuantity,
    removeCartItem,
} from "../shop/cartStorage";

const money = (amount) =>
    Number(amount).toLocaleString("en-AE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

function Price({ value }) {
    return <span className="cart-money"><DirhamIcon size="0.8em" /> {money(value)}</span>;
}

function getLine(item) {
    const product = products.find((p) => String(p.id) === String(item.id)) ||
        products.find((p) => p.slug === item.slug);
    const unitPrice = Number(product?.sizePrices?.[item.selected.Size] ?? product?.price);
    const validOptions = (product?.variants || []).every((v) =>
        v.values.includes(item.selected[v.label]),
    );
    const available = !!product && !product.comingSoon && validOptions &&
        Number.isFinite(unitPrice) && unitPrice >= 0;
    return {
        ...item,
        key: cartItemKey(item),
        title: product?.title || item.title || "Product",
        slug: product?.slug,
        image: product?.images?.[0] || product?.photo || item.image || "",
        available,
        unitPrice: available ? unitPrice : 0,
        lineTotal: available ? Math.round(unitPrice * 100) * item.quantity / 100 : 0,
    };
}

export default function CartClient() {
    const [items, setItems] = useState([]);
    const [ready, setReady] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        function syncCart() {
            try {
                setItems(readCart());
                setError("");
            } catch {
                setError("Unable to load your saved cart. Please check your browser storage.");
            } finally {
                setReady(true);
            }
        }
        function onStorage(event) {
            if (event.key === CART_KEY || event.key === null) syncCart();
        }
        syncCart();
        window.addEventListener("storage", onStorage);
        window.addEventListener(CART_EVENT, syncCart);
        return () => {
            window.removeEventListener("storage", onStorage);
            window.removeEventListener(CART_EVENT, syncCart);
        };
    }, []);

    function changeQuantity(key, quantity) {
        try {
            setItems(updateCartQuantity(key, quantity));
            setError("");
        } catch (err) {
            setError(err?.message?.startsWith("You can add")
                ? err.message : "Unable to update your cart. Please try again.");
        }
    }

    function remove(key) {
        try {
            setItems(removeCartItem(key));
            setError("");
        } catch {
            setError("Unable to remove this product. Please try again.");
        }
    }

    const lines = items.map(getLine);
    const itemCount = lines.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = lines.reduce((sum, item) => sum + Math.round(item.lineTotal * 100), 0) / 100;
    const hasUnavailable = lines.some((item) => !item.available || item.quantity > MAX_QUANTITY);
    const enquiryText = [
        "Hi IGNITE, I would like to enquire about the following shop items:",
        ...lines.map((item) => {
            const options = Object.entries(item.selected).map(([key, value]) => `${key}: ${value}`).join(", ");
            return `${item.quantity} × ${item.title}${options ? " (" + options + ")" : ""} — AED ${money(item.lineTotal)}`;
        }),
        `Total: AED ${money(subtotal)}`,
        "Please confirm availability and collection.",
    ].join("\n");

    return (
        <>
            <SiteHeader />
            <main className="shop-cart">
                <div className="cart-breadcrumb"><Link href="/shop">Shop</Link> / Cart</div>
                <div className="cart-heading">
                    <div><h1>Your cart</h1><p>{ready && (!error || lines.length > 0) ? `${itemCount} ${itemCount === 1 ? "item" : "items"} in your cart` : "Review your products"}</p></div>
                    <Link href="/shop" className="cart-back">← Continue shopping</Link>
                </div>

                {error && <p role="alert" className="cart-error">{error}</p>}

                {!ready ? (
                    <div className="cart-empty" role="status">Loading your cart…</div>
                ) : lines.length === 0 ? (
                    !error && <div className="cart-empty">
                        <div className="empty-icon" aria-hidden="true">🛍</div>
                        <h2>Your cart is empty</h2>
                        <p>Explore the IGNITE shop to find your next water sports essential.</p>
                        <Link href="/shop" className="cart-primary">Explore the shop</Link>
                    </div>
                ) : (
                    <div className="cart-layout">
                        <section aria-label="Cart products" className="cart-products">
                            <div className="cart-table-heading"><span>Product</span><span>Price</span><span>Quantity</span><span>Total</span></div>
                            {lines.map((item) => (
                                <article className="cart-line" key={item.key}>
                                    <div className="cart-product">
                                        <div className="cart-photo">
                                            {item.image ? <img src={item.image} alt={item.title} /> : <span>No image</span>}
                                        </div>
                                        <div className="cart-info">
                                            {item.slug ? <Link href={`/shop/${item.slug}`} className="cart-product-title">{item.title}</Link> : <strong>{item.title}</strong>}
                                            {Object.entries(item.selected).map(([key, value]) =>
                                                <p className="cart-option" key={key}>{key}: {String(value)}</p>
                                            )}
                                            {!item.available && <p className="cart-unavailable">Unavailable — please remove or reselect this item.</p>}
                                            {item.quantity > MAX_QUANTITY && <p className="cart-unavailable">Reduce quantity to {MAX_QUANTITY} or less.</p>}
                                            <button type="button" className="cart-remove" onClick={() => remove(item.key)} aria-label={`Remove ${item.title}`}>Remove</button>
                                        </div>
                                    </div>
                                    <div className="cart-unit"><span className="mobile-label">Unit price</span>{item.available ? <Price value={item.unitPrice} /> : "—"}</div>
                                    <div className="cart-qty" aria-label={`Quantity for ${item.title}`}>
                                        <button type="button" onClick={() => changeQuantity(item.key, item.quantity - 1)} disabled={item.quantity <= 1} aria-label={`Decrease quantity of ${item.title}`}>−</button>
                                        <span aria-live="polite">{item.quantity}</span>
                                        <button type="button" onClick={() => changeQuantity(item.key, item.quantity + 1)} disabled={!item.available || item.quantity >= MAX_QUANTITY} aria-label={`Increase quantity of ${item.title}`}>+</button>
                                    </div>
                                    <div className="cart-line-total"><span className="mobile-label">Total</span>{item.available ? <Price value={item.lineTotal} /> : "—"}</div>
                                </article>
                            ))}
                        </section>

                        <aside className="cart-summary">
                            <h2>Order summary</h2>
                            <div className="summary-row"><span>Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span><Price value={subtotal} /></div>
                            <div className="summary-row"><span>Collection</span><strong>IGNITE Water Sports - RIVA Beach Club</strong></div>
                            <div className="summary-total"><strong>Total</strong><Price value={subtotal} /></div>
                            {hasUnavailable ? <p className="cart-warning">Please resolve unavailable items or quantities before enquiring.</p> :
                                <a className="cart-primary" href={`https://wa.me/971522495311?text=${encodeURIComponent(enquiryText)}`} target="_blank" rel="noopener noreferrer">Checkout</a>
                            }
                            <p className="summary-note">Collect your order at IGNITE Water Sports - RIVA Beach Club, Palm Jumeirah. Contact us for delivery or shipping options.</p>
                            <Link className="summary-link" href="/shop">Continue shopping</Link>
                        </aside>
                    </div>
                )}
            </main>
            <SiteFooter />
            <style jsx>{`
                .shop-cart{max-width:1240px;min-height:50vh;margin:0 auto;padding:46px 22px 70px;color:#222e34;box-sizing:border-box}
                .cart-breadcrumb{font-size:14px;color:#6b7479;margin-bottom:16px}
                .cart-breadcrumb :global(a){color:#68777c;text-decoration:none}
                .cart-heading{display:flex;justify-content:space-between;align-items:center;gap:18px;margin-bottom:28px}
                .cart-heading h1{font-size:clamp(30px,4vw,42px);line-height:1.15;margin:0 0 8px;color:#222e34}
                .cart-heading p{margin:0;color:#68777c}
                .shop-cart :global(.cart-back){color:#087c90;font-weight:700;text-decoration:none;font-size:14px}
                .cart-layout{display:grid;grid-template-columns:minmax(0,1fr) minmax(285px,340px);gap:24px;align-items:start}
                .cart-products{border:1px solid #e4e9eb;border-radius:16px;overflow:hidden;min-width:0;background:#fff}
                .cart-table-heading,.cart-line{display:grid;grid-template-columns:minmax(0,1fr) 90px 110px 100px;gap:12px;align-items:center;padding:20px 16px}
                .cart-table-heading{background:#f4f6f7;font-size:12px;text-transform:uppercase;letter-spacing:.05em;font-weight:700;color:#68777c}
                .cart-table-heading span:last-child{text-align:right}
                .cart-line+.cart-line{border-top:1px solid #e4e9eb}
                .cart-product{display:flex;align-items:flex-start;gap:12px;min-width:0}
                .cart-photo{width:86px;aspect-ratio:1;flex:0 0 86px;border-radius:10px;background:#e9eef0;overflow:hidden;display:grid;place-items:center;color:#68777c;font-size:11px}
                .cart-photo img{width:100%;height:100%;object-fit:cover;display:block}
                .cart-info{min-width:0;overflow-wrap:anywhere}
                .cart-info :global(.cart-product-title),.cart-info strong{font-size:15px;font-weight:750;color:#222e34;text-decoration:none;line-height:1.3}
                .cart-option{color:#68777c;font-size:13px;margin:4px 0 0;line-height:1.4}
                .cart-remove{min-height:0;margin:8px 0 0;padding:0;border:0;border-radius:0;background:none;color:#9f4242;font-size:12px;font-weight:600;text-decoration:underline;cursor:pointer}
                .cart-unit,.cart-line-total{font-size:14px;font-weight:650;white-space:nowrap}
                .cart-line-total{text-align:right;color:#222e34;font-weight:800}
                .shop-cart :global(.cart-money){display:inline-flex;align-items:baseline;gap:4px;white-space:nowrap;font-variant-numeric:tabular-nums}
                .cart-qty{display:grid;grid-template-columns:34px minmax(30px,1fr) 34px;border:1px solid #d8dfe2;border-radius:8px;align-items:center;overflow:hidden;height:40px;box-sizing:border-box}
                .cart-qty button{width:34px;min-width:0;height:38px;min-height:0;padding:0;margin:0;border:0;border-radius:0;background:#f5f7f8;color:#222e34;font-size:18px;cursor:pointer}
                .cart-qty button:disabled{opacity:.35;cursor:not-allowed}
                .cart-qty span{text-align:center;font-size:14px;font-weight:700}
                .mobile-label{display:none}
                .cart-summary{background:#222e34;color:#fff;border-radius:18px;padding:25px 22px;position:sticky;top:110px}
                .cart-summary h2{margin:0 0 22px;font-size:23px;color:white}
                .summary-row{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:17px;font-size:14px;color:#c3ced2}
                .summary-row strong{font-size:13px;color:white;text-align:right}
                .summary-total{border-top:1px solid #425158;padding:20px 0 24px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:17px}
                .summary-total :global(.cart-money){font-size:25px;font-weight:800}
                .shop-cart :global(.cart-primary){display:block;box-sizing:border-box;text-align:center;text-decoration:none;background:#e69b4b;color:#fff!important;border-radius:10px;padding:15px 20px;font-weight:800;line-height:1.45;font-size:15px}
                .shop-cart :global(.cart-primary:hover){background:#f5ab5c}
                .summary-note{font-size:13px;line-height:1.6;color:#b9c6ca;margin:16px 0}
                .cart-summary :global(.summary-link){display:block;text-align:center;color:#fff;text-decoration:underline;font-size:13px}
                .cart-empty{padding:50px 20px;text-align:center;background:#f7f8fa;border-radius:18px}
                .empty-icon{font-size:36px;margin-bottom:14px}
                .cart-empty h2{margin:0 0 8px;color:#222e34}
                .cart-empty p{color:#68777c;margin:0 0 22px}
                .cart-empty :global(.cart-primary){display:inline-block}
                .cart-error{color:#9f2424;background:#fff1f1;border-radius:9px;padding:12px 15px}
                .cart-unavailable{font-size:12px;color:#9f2424;margin:6px 0}
                .cart-warning{font-size:14px;color:#ffcc93;line-height:1.5}
                .shop-cart :global(a:focus-visible),.cart-qty button:focus-visible,.cart-remove:focus-visible{outline:2px solid #49b9cd;outline-offset:-2px}
                @media(max-width:950px){.cart-layout{grid-template-columns:1fr}.cart-summary{position:static}.cart-table-heading,.cart-line{grid-template-columns:minmax(0,1fr) 100px 110px 110px}}
                @media(max-width:600px){.shop-cart{padding:28px 15px 44px}.cart-heading{align-items:flex-start;flex-direction:column;gap:12px;margin-bottom:20px}.cart-table-heading{display:none}.cart-line{display:grid;grid-template-columns:minmax(0,1fr) 100px minmax(0,1fr);gap:15px 8px;padding:16px 13px}.cart-product{grid-column:1/-1}.cart-photo{width:78px;flex-basis:78px}.mobile-label{display:block;font-size:10px;color:#68777c;text-transform:uppercase;font-weight:700;margin-bottom:5px}.cart-qty{align-self:end;grid-template-columns:30px minmax(28px,1fr) 30px}.cart-qty button{width:30px}.cart-line-total,.cart-unit{font-size:13px}.cart-summary{padding:22px 18px}}
            `}</style>
        </>
    );
}

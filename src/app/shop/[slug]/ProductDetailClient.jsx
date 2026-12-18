"use client";
import { useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { DirhamIcon } from "dirham/react";
import "dirham/css";
import products from "../products.json";
import { addCartItem, MAX_QUANTITY } from "../cartStorage";
export default function ProductDetailClient({ product }) {
    const [image, setImage] = useState(0);
    const [selected, setSelected] = useState({});
    const [message, setMessage] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded] = useState(false);
    const price = product.sizePrices?.[selected.Size] ?? product.price;
    const related = products
        .filter((p) => p.id !== product.id && !p.comingSoon)
        .sort(
            (a, b) =>
                Number(b.category === product.category) -
                Number(a.category === product.category),
        )
        .slice(0, 3);
    function changeQuantity(value) {
        setQuantity(value);
        setMessage("");
        setAdded(false);
    }

    function add(e) {
        e.preventDefault();
        setAdded(false);
        if (product.comingSoon) return;
        if (!Number.isInteger(Number(quantity)) || Number(quantity) < 1 ||
            Number(quantity) > MAX_QUANTITY) {
            setMessage(`Choose a quantity between 1 and ${MAX_QUANTITY}.`);
            return;
        }
        if ((product.variants || []).some((v) => !v.values.includes(selected[v.label]))) {
            setMessage("Please select all product options.");
            return;
        }
        try {
            addCartItem({
                id: product.id,
                slug: product.slug,
                title: product.title,
                price: Number(price),
                selected: { ...selected },
                quantity: Number(quantity),
                image: product.images?.[0] || product.photo || "",
            });
            setAdded(true);
            setMessage(`${quantity} item${Number(quantity) === 1 ? "" : "s"} added to cart.`);
        } catch (error) {
            setMessage(error?.message?.startsWith("You can add")
                ? error.message
                : "Unable to add to cart. Please try again.");
        }
    }
    return (
        <>
            <SiteHeader />
            <main className="detail">
                <div className="product-grid">
                    <div>
                        <div className="main-photo">
                            {product.images[image] ? (
                                <img
                                    src={product.images[image]}
                                    alt={product.title}
                                />
                            ) : (
                                <span>Product photo</span>
                            )}
                        </div>
                        <div className="thumbs">
                            {product.images.map((src, i) => (
                                <button
                                    type="button"
                                    key={i}
                                    className={image === i ? "active" : ""}
                                    onClick={() => setImage(i)}
                                    aria-label={`View photo ${i + 1}`}
                                >
                                    <img src={src} alt="" />
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <div className="crumb">
                            <Link href="/shop">Shop</Link> / {product.category}
                        </div>
                        <h1>{product.title}</h1>
                        <p className="price">
                            {product.comingSoon ? (
                                "Coming soon"
                            ) : (
                                <>
                                    {!selected.Size && product.pricePrefix}{" "}
                                    <DirhamIcon size="1em" /> {price}
                                </>
                            )}
                        </p>
                        <p className="short">{product.shortDescription}</p>
                        {product.note && <p>{product.note}</p>}
                        {product.comingSoon ? (
                            <a
                                className="add"
                                href={`https://wa.me/971522495311?text=${encodeURIComponent("Please let me know when " + product.title + " is available.")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Tell me when it is here
                            </a>
                        ) : (
                            <form onSubmit={add}>
                                {product.variants.map((v) => (
                                    <label key={v.label}>
                                        {v.label}
                                        <select
                                            required
                                            value={selected[v.label] || ""}
                                            onChange={(e) => {
                                                setSelected((prev) => ({
                                                    ...prev,
                                                    [v.label]: e.target.value,
                                                }));
                                                setMessage("");
                                                setAdded(false);
                                            }}
                                        >
                                            <option value="">
                                                Select {v.label.toLowerCase()}
                                            </option>
                                            {v.values.map((value) => (
                                                <option key={value}>
                                                    {value}
                                                </option>
                                            ))}
                                        </select>
                                    </label>
                                ))}
                                <div className="quantity-section">
                                    <label htmlFor="product-quantity">Quantity</label>
                                    <div className="quantity-control">
                                        <button
                                            type="button"
                                            aria-label="Decrease quantity"
                                            disabled={Number(quantity) <= 1}
                                            onClick={() => changeQuantity(Math.max(1, Number(quantity) - 1))}
                                        >−</button>
                                        <input
                                            id="product-quantity"
                                            type="number"
                                            min="1"
                                            max={MAX_QUANTITY}
                                            step="1"
                                            required
                                            inputMode="numeric"
                                            value={quantity}
                                            onChange={(e) => changeQuantity(e.target.value === "" ? "" : Number(e.target.value))}
                                        />
                                        <button
                                            type="button"
                                            aria-label="Increase quantity"
                                            disabled={Number(quantity) >= MAX_QUANTITY}
                                            onClick={() => changeQuantity(Math.min(MAX_QUANTITY, Math.max(1, Number(quantity) + 1)))}
                                        >+</button>
                                    </div>
                                </div>
                                <button className="add" type="submit">
                                    ADD TO CART
                                </button>
                                <div className="cart-actions">
                                    {message && <p className={added ? "cart-success" : "cart-error"} role="status">{message}</p>}
                                    <Link href="/cart">View cart →</Link>
                                </div>
                                <p className="short">
                                    Collect at RIVA Beach Club
                                </p>
                            </form>
                        )}
                    </div>
                </div>
                <div className="below">
                    {(product.description || product.details.length > 0) && (
                        <section className="panel">
                            <h2>DESCRIPTION</h2>
                            <p>{product.description}</p>
                            <ul>
                                {product.details.map((d) => (
                                    <li key={d}>{d}</li>
                                ))}
                            </ul>
                            {product.instructions?.length > 0 && (
                                <>
                                    <h3>How to use</h3>
                                    {product.instructions.map((t) => (
                                        <p key={t}>{t}</p>
                                    ))}
                                </>
                            )}
                            {product.care?.length > 0 && (
                                <>
                                    <h3>Care</h3>
                                    {product.care.map((t) => (
                                        <p key={t}>{t}</p>
                                    ))}
                                </>
                            )}
                        </section>
                    )}
                    {product.safety && (
                        <section className="panel">
                            <h2>SAFETY</h2>
                            <p>{product.safety}</p>
                        </section>
                    )}
                    <section className="panel">
                        <h2>DELIVERY AND RETURNS</h2>
                        <p>
                            Collect your order at RIVA Beach Club on Palm
                            Jumeirah. Need it delivered or shipped abroad?
                            Message us and we will quote.
                        </p>
                        <p>
                            Size exchanges within 7 days of collection, if the
                            item is unworn, unwashed and has its tags. For
                            hygiene reasons we cannot exchange swim caps or
                            items worn in the water.
                        </p>
                        <p>
                            If an item is faulty, we will replace it or refund
                            you. Custom and wholesale orders are final.
                        </p>
                        {product.instructions && (
                            <p>
                                IGNITE is not responsible for loss or damage to
                                personal property.
                            </p>
                        )}
                    </section>
                    <section className="panel">
                        <h2>PAIRS WELL WITH</h2>
                        <div className="related">
                            {related.map((p) => (
                                <Link
                                    key={p.id}
                                    href={`/shop/${p.slug}`}
                                    className="card"
                                >
                                    <div className="related-photo">
                                        {p.photo && (
                                            <img src={p.photo} alt={p.title} />
                                        )}
                                    </div>
                                    <div className="card-info">
                                        <strong>{p.title}</strong>
                                        <p>{p.shortDescription}</p>
                                        <span className="price">
                                            {p.pricePrefix}{" "}
                                            <DirhamIcon size="1em" /> {p.price}
                                        </span>
                                        <span className="add">
                                            View product
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
            <SiteFooter />
            <style jsx>{`
.detail{max-width:1180px;margin:auto;padding:48px 22px 65px;color:#222e34;background:#fff}.product-grid{display:grid;grid-template-columns:1fr 1fr;gap:42px;align-items:start}.main-photo,.related-photo{aspect-ratio:3/3;background:#e2e8eb;border-radius:14px;overflow:hidden;display:grid;place-items:center;color:#89959b}.main-photo img,.related-photo img,.thumbs img{width:100%;height:100%;object-fit:cover;display:block}.thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px}.thumbs button{aspect-ratio:3/4;border:2px solid transparent;padding:0;overflow:hidden;border-radius:10px;cursor:pointer}.thumbs button.active{border-color:#e69b4b}.crumb{font-size:13px;color:#8b949a;margin-bottom:10px}.detail h1{font-size:32px;line-height:1.2;margin:0}.price{display:flex;align-items:center;gap:5px;color:#f0923c;font-weight:800;font-size:25px;margin:12px 0}.short{color:#6b7479;line-height:1.6}.detail label{display:block;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-top:16px}.detail select{display:block;width:100%;padding:12px;border:1px solid #222e34;border-radius:6px;background:white;margin:6px 0 14px;color:#444}.add{display:block;width:100%;box-sizing:border-box;background:#e69b4b;color:white!important;text-align:center;font-weight:700;padding:17px;border:0;border-radius:12px;text-decoration:none;cursor:pointer}.add:hover{color:#54c8e8 !important;}.quantity-section{margin-bottom:18px}.quantity-section label{margin-bottom:8px}.quantity-control{display:inline-flex;align-items:center;border:1px solid #cbd3d7;border-radius:8px;overflow:hidden;height:48px;background:white}.quantity-control button,.quantity-control input{box-sizing:border-box;height:46px;margin:0;border:0;border-radius:0;padding:0;text-align:center;background:white;color:#222e34;font-size:18px;min-height:0;box-shadow:none}.quantity-control button{width:46px;min-width:46px;cursor:pointer;font-weight:600}.quantity-control button:disabled{opacity:.35;cursor:not-allowed}.quantity-control input{width:64px;min-width:0;border-left:1px solid #e1e6e8;border-right:1px solid #e1e6e8;appearance:textfield;-moz-appearance:textfield}.quantity-control input::-webkit-inner-spin-button,.quantity-control input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}.quantity-control :focus-visible{outline:2px solid #087c90;outline-offset:-2px}.cart-actions{margin-top:14px}.cart-actions :global(a){color:#087c90;font-weight:700;text-decoration:underline}.cart-actions p{margin:0 0 7px;font-size:14px}.cart-success{color:#18724f}.cart-error{color:#b32c2c}.below{display:grid;gap:14px;margin-top:34px}.panel{background:#f7f8fa;border-radius:20px;padding:24px 26px}.panel h2{font-size:15px;letter-spacing:.12em;color:#6f777c;margin:0 0 12px}.panel p,.panel li{color:#3f4a50;line-height:1.6}.related{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.card{background:white;border-radius:14px;overflow:hidden;border:1px solid #e6e9ec;text-decoration:none;color:inherit;display:block}.card-info{padding:12px}.card-info p{font-size:13px}.card-info .price{font-size:16px}.card-info .add{font-size:13px;padding:10px}@media(max-width:720px){.product-grid{grid-template-columns:1fr;gap:22px}.detail{padding:24px 16px 40px}.detail h1{font-size:26px}.panel{padding:20px 16px}}@media(max-width:560px){.related{grid-template-columns:repeat(2,minmax(0,1fr))}}
`}</style>
        </>
    );
}

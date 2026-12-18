export const CART_KEY = "ignite-shop-cart";
export const CART_EVENT = "ignite-cart-updated";
export const MAX_QUANTITY = 99;

export function cartItemKey(item) {
    const options = Object.entries(item.selected || {}).sort(
        ([a], [b]) => a.localeCompare(b)
    );

    return JSON.stringify([
        String(item.id ?? item.slug),
        options,
    ]);
}

export function readCart() {
    const saved = JSON.parse(
        window.localStorage.getItem(CART_KEY) || "[]"
    );

    if (!Array.isArray(saved)) {
        throw new Error("Invalid saved cart.");
    }

    const items = new Map();

    for (const item of saved) {
        if (!item || (item.id == null && !item.slug)) continue;

        const quantity = Number(item.quantity);

        if (!Number.isSafeInteger(quantity) || quantity < 1) continue;

        const selected =
            item.selected &&
            typeof item.selected === "object" &&
            !Array.isArray(item.selected)
                ? item.selected
                : {};

        const normalized = { ...item, selected, quantity };
        const key = cartItemKey(normalized);
        const existing = items.get(key);
        const combined = (existing?.quantity || 0) + quantity;

        if (!Number.isSafeInteger(combined)) {
            throw new Error("Invalid cart quantity.");
        }

        items.set(key, {
            ...normalized,
            quantity: combined,
        });
    }

    return [...items.values()];
}

function saveCart(items) {
    window.localStorage.setItem(
        CART_KEY,
        JSON.stringify(items)
    );

    window.dispatchEvent(new Event(CART_EVENT));

    return items;
}

export function addCartItem(item) {
    const quantity = Number(item.quantity);

    if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > MAX_QUANTITY
    ) {
        throw new Error(
            `Choose a quantity between 1 and ${MAX_QUANTITY}.`
        );
    }

    const items = readCart();
    const key = cartItemKey(item);

    const previous = items.find(
        (entry) => cartItemKey(entry) === key
    );

    const nextQuantity = (previous?.quantity || 0) + quantity;

    if (nextQuantity > MAX_QUANTITY) {
        throw new Error(
            `You can add up to ${MAX_QUANTITY} of each product option.`
        );
    }

    const next = {
        ...item,
        quantity: nextQuantity,
    };

    return saveCart(
        previous
            ? items.map((entry) =>
                  cartItemKey(entry) === key ? next : entry
              )
            : [...items, next]
    );
}

export function updateCartQuantity(key, quantity) {
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
        throw new Error("Enter a valid quantity.");
    }

    const items = readCart();

    const previous = items.find(
        (item) => cartItemKey(item) === key
    );

    if (
        previous &&
        quantity > MAX_QUANTITY &&
        quantity >= previous.quantity
    ) {
        throw new Error(
            `You can add up to ${MAX_QUANTITY} of each product option.`
        );
    }

    return saveCart(
        items.map((item) =>
            cartItemKey(item) === key
                ? { ...item, quantity }
                : item
        )
    );
}

export function removeCartItem(key) {
    return saveCart(
        readCart().filter(
            (item) => cartItemKey(item) !== key
        )
    );
}
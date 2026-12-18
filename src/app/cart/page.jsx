import CartClient from "./CartClient";

export const metadata = {
    title: "Shopping cart",
    description: "Review your IGNITE Water Sports shop products.",
    robots: { index: false, follow: true },
};

export default function CartPage() {
    return <CartClient />;
}

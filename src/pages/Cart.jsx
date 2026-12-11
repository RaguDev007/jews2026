import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { items, removeItem, addItem, totalAmount } = useCart();

    if (items.length === 0) {
        return (
            <div className="container section" style={{ textAlign: 'center', minHeight: '50vh' }}>
                <h2>Your Cart is Empty</h2>
                <p style={{ marginBottom: '20px' }}>Looks like you haven't added any jewellery yet.</p>
                <Link to="/products" className="btn btn-primary">Browse Catalogue</Link>
            </div>
        );
    }

    return (
        <div className="container section">
            <h2>Your Shopping Cart</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', marginTop: '20px' }}>
                {/* Cart Items List */}
                <div>
                    {items.map((item) => {
                        const p = item.product;
                        return (
                            <div key={p.id} style={{
                                display: 'flex', gap: '20px', background: '#fff', padding: '20px',
                                marginBottom: '15px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-line)'
                            }}>
                                <img
                                    src={p.images?.[0]?.imageUrl || 'https://placehold.co/100'}
                                    alt={p.name}
                                    style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
                                />
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ margin: '0 0 5px', fontSize: '1.1rem' }}>{p.name}</h3>
                                    <p style={{ margin: '0 0 10px', color: 'var(--color-bronze-500)', fontSize: '0.9rem' }}>₹{Number(p.price).toLocaleString('en-IN')}</p>

                                    {/* Quantity Controls */}
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span style={{ fontSize: '0.9rem' }}>Qty: {item.qty}</span>
                                        <button className="btn btn-outline" style={{ padding: '2px 10px', fontSize: '0.8rem' }} onClick={() => addItem(p)}>+</button>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeItem(p.id)}
                                    style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', alignSelf: 'flex-start', fontWeight: 'bold' }}
                                >
                                    Remove
                                </button>
                            </div>
                        );
                    })}
                </div>

                {/* Order Summary */}
                <div style={{ background: 'var(--color-ivory-200)', padding: '24px', borderRadius: 'var(--radius-md)', height: 'fit-content' }}>
                    <h3 style={{ marginTop: 0 }}>Order Summary</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                        <span>Subtotal</span>
                        <strong>₹{totalAmount.toLocaleString('en-IN')}</strong>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-ink-600)', marginBottom: '20px' }}>
                        Shipping & taxes calculated at checkout.
                    </p>
                    <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => alert('Checkout flow coming soon!')}>
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ChevronLeft, Lock, Check, Package, CreditCard, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const STEPS = [
  { id: 1, label: 'Shipping', icon: MapPin },
  { id: 2, label: 'Payment', icon: CreditCard },
  { id: 3, label: 'Review', icon: Package },
];

export default function Checkout() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [step, setStep] = useState(1);
  const [shipping, setShipping] = useState({
    name: '', street: '', city: '', state: '', zip: '', country: '', email: '', phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const { data: cartItems = [] } = useQuery({
    queryKey: ['cart'],
    queryFn: () => base44.entities.CartItem.list(),
  });

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = subtotal >= 250 ? 0 : 15;
  const total = subtotal + shippingCost;

  const createOrderMutation = useMutation({
    mutationFn: async () => {
      const orderNumber = `ORD-${Date.now().toString(36).toUpperCase()}`;
      const order = await base44.entities.Order.create({
        order_number: orderNumber,
        items: cartItems.map(item => ({
          product_id: item.product_id,
          product_name: item.product_name,
          product_image: item.product_image,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          price: item.price,
        })),
        subtotal,
        shipping_cost: shippingCost,
        total,
        status: 'processing',
        shipping_address: shipping,
        payment_method: paymentMethod,
        loyalty_points_earned: Math.floor(total),
      });
      // Clear cart
      for (const item of cartItems) {
        await base44.entities.CartItem.delete(item.id);
      }
      return order;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      setOrderPlaced(true);
    },
  });

  if (orderPlaced) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="h-20 w-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6"
          >
            <Check className="h-8 w-8 text-accent" />
          </motion.div>
          <h1 className="text-2xl font-light mb-2">Order Confirmed</h1>
          <p className="text-muted-foreground text-sm mb-8">
            Thank you for your purchase. You'll receive a confirmation email shortly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild className="rounded-full h-11 px-8 text-xs tracking-wider uppercase">
              <Link to="/account">View Order</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full h-11 px-8 text-xs tracking-wider uppercase">
              <Link to="/shop">Continue Shopping</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Your cart is empty</p>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/shop">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-8">
        <ChevronLeft className="h-4 w-4" /> Back
      </button>

      {/* Steps */}
      <div className="flex items-center justify-center gap-0 mb-12">
        {STEPS.map((s, i) => (
          <React.Fragment key={s.id}>
            <div className="flex items-center gap-2">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                step >= s.id ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground'
              }`}>
                {step > s.id ? <Check className="h-4 w-4" /> : s.id}
              </div>
              <span className={`text-xs tracking-wider uppercase hidden sm:inline ${
                step >= s.id ? 'text-foreground' : 'text-muted-foreground'
              }`}>
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-12 sm:w-20 h-px mx-2 ${step > s.id ? 'bg-foreground' : 'bg-border'}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-8 lg:gap-16">
        {/* Form */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="shipping"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h2 className="text-lg font-medium mb-6">Shipping Address</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <Label className="text-xs tracking-wider uppercase text-muted-foreground">Full Name</Label>
                    <Input value={shipping.name} onChange={(e) => setShipping({...shipping, name: e.target.value})} className="mt-1.5 h-11 rounded-lg" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="text-xs tracking-wider uppercase text-muted-foreground">Email</Label>
                    <Input type="email" value={shipping.email} onChange={(e) => setShipping({...shipping, email: e.target.value})} className="mt-1.5 h-11 rounded-lg" />
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="text-xs tracking-wider uppercase text-muted-foreground">Address</Label>
                    <Input value={shipping.street} onChange={(e) => setShipping({...shipping, street: e.target.value})} className="mt-1.5 h-11 rounded-lg" />
                  </div>
                  <div>
                    <Label className="text-xs tracking-wider uppercase text-muted-foreground">City</Label>
                    <Input value={shipping.city} onChange={(e) => setShipping({...shipping, city: e.target.value})} className="mt-1.5 h-11 rounded-lg" />
                  </div>
                  <div>
                    <Label className="text-xs tracking-wider uppercase text-muted-foreground">State</Label>
                    <Input value={shipping.state} onChange={(e) => setShipping({...shipping, state: e.target.value})} className="mt-1.5 h-11 rounded-lg" />
                  </div>
                  <div>
                    <Label className="text-xs tracking-wider uppercase text-muted-foreground">ZIP Code</Label>
                    <Input value={shipping.zip} onChange={(e) => setShipping({...shipping, zip: e.target.value})} className="mt-1.5 h-11 rounded-lg" />
                  </div>
                  <div>
                    <Label className="text-xs tracking-wider uppercase text-muted-foreground">Phone</Label>
                    <Input value={shipping.phone} onChange={(e) => setShipping({...shipping, phone: e.target.value})} className="mt-1.5 h-11 rounded-lg" />
                  </div>
                </div>
                <Button className="w-full h-12 rounded-full text-xs tracking-[0.15em] uppercase mt-4" onClick={() => setStep(2)}>
                  Continue to Payment
                </Button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-5"
              >
                <h2 className="text-lg font-medium mb-6">Payment Method</h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                  {[
                    { value: 'card', label: 'Credit / Debit Card' },
                    { value: 'paypal', label: 'PayPal' },
                    { value: 'apple_pay', label: 'Apple Pay' },
                  ].map(method => (
                    <label
                      key={method.value}
                      className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                        paymentMethod === method.value ? 'border-foreground bg-muted/50' : 'border-border'
                      }`}
                    >
                      <RadioGroupItem value={method.value} />
                      <span className="text-sm font-medium">{method.label}</span>
                    </label>
                  ))}
                </RadioGroup>

                {paymentMethod === 'card' && (
                  <div className="space-y-4 pt-4">
                    <div>
                      <Label className="text-xs tracking-wider uppercase text-muted-foreground">Card Number</Label>
                      <Input placeholder="•••• •••• •••• ••••" className="mt-1.5 h-11 rounded-lg" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs tracking-wider uppercase text-muted-foreground">Expiry</Label>
                        <Input placeholder="MM/YY" className="mt-1.5 h-11 rounded-lg" />
                      </div>
                      <div>
                        <Label className="text-xs tracking-wider uppercase text-muted-foreground">CVC</Label>
                        <Input placeholder="•••" className="mt-1.5 h-11 rounded-lg" />
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-3 pt-4">
                  <Button variant="outline" className="flex-1 h-12 rounded-full text-xs tracking-wider uppercase" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button className="flex-1 h-12 rounded-full text-xs tracking-wider uppercase" onClick={() => setStep(3)}>
                    Review Order
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="review"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h2 className="text-lg font-medium mb-6">Review Order</h2>

                <div className="rounded-xl border border-border p-4 space-y-3">
                  <p className="text-xs tracking-wider uppercase text-muted-foreground font-medium">Shipping to</p>
                  <p className="text-sm">{shipping.name}</p>
                  <p className="text-sm text-muted-foreground">{shipping.street}, {shipping.city} {shipping.state} {shipping.zip}</p>
                </div>

                <div className="rounded-xl border border-border p-4 space-y-3">
                  <p className="text-xs tracking-wider uppercase text-muted-foreground font-medium">Payment</p>
                  <p className="text-sm capitalize">{paymentMethod.replace('_', ' ')}</p>
                </div>

                <div className="rounded-xl border border-border p-4 space-y-3">
                  <p className="text-xs tracking-wider uppercase text-muted-foreground font-medium">Items</p>
                  {cartItems.map(item => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="h-14 w-12 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                        {item.product_image && <img src={item.product_image} alt="" className="h-full w-full object-cover" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.product_name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1 h-12 rounded-full text-xs tracking-wider uppercase" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button
                    className="flex-1 h-12 rounded-full text-xs tracking-[0.15em] uppercase gap-2"
                    onClick={() => createOrderMutation.mutate()}
                    disabled={createOrderMutation.isPending}
                  >
                    <Lock className="h-3.5 w-3.5" />
                    {createOrderMutation.isPending ? 'Placing Order...' : `Place Order — $${total.toFixed(2)}`}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-2">
          <div className="lg:sticky lg:top-36 rounded-2xl bg-muted/50 p-6 space-y-4">
            <h3 className="text-sm tracking-[0.1em] uppercase font-medium">Order Summary</h3>
            <div className="space-y-3">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="h-16 w-14 rounded-lg bg-muted overflow-hidden flex-shrink-0 relative">
                    {item.product_image && <img src={item.product_image} alt="" className="h-full w-full object-cover" />}
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-foreground text-background text-[10px] flex items-center justify-center font-medium">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.product_name}</p>
                    <p className="text-xs text-muted-foreground">{item.size} {item.color && `· ${item.color}`}</p>
                  </div>
                  <p className="text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>
            <hr className="border-border" />
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span>{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
              </div>
            </div>
            <hr className="border-border" />
            <div className="flex justify-between font-medium text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
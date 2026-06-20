
"use client";

import { useState } from "react";

export default function CheckoutPage() {
const [step, setStep] = useState(1);

const [shipping, setShipping] = useState({
name: "",
address: "",
city: "",
});

const [billing, setBilling] = useState({
email: "",
phone: "",
});

const [payment, setPayment] = useState({
cardNumber: "",
expiry: "",
cvv: "",
});

return ( 
<main className="max-w-3xl mx-auto p-8"> <h1 className="text-4xl font-bold mb-8">
Checkout </h1>

```
  {step === 1 && (
    <div className="space-y-4">

      <h2 className="text-2xl font-bold">
        Shipping Information
      </h2>

      <input
        placeholder="Full Name"
        className="border p-2 w-full"
        value={shipping.name}
        onChange={(e) =>
          setShipping({
            ...shipping,
            name: e.target.value,
          })
        }
      />

      <input
        placeholder="Address"
        className="border p-2 w-full"
        value={shipping.address}
        onChange={(e) =>
          setShipping({
            ...shipping,
            address: e.target.value,
          })
        }
      />

      <input
        placeholder="City"
        className="border p-2 w-full"
        value={shipping.city}
        onChange={(e) =>
          setShipping({
            ...shipping,
            city: e.target.value,
          })
        }
      />

      <button
        onClick={() => setStep(2)}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Continue
      </button>

    </div>
  )}

  {step === 2 && (
    <div className="space-y-4">

      <h2 className="text-2xl font-bold">
        Billing Information
      </h2>

      <input
        placeholder="Email"
        className="border p-2 w-full"
        value={billing.email}
        onChange={(e) =>
          setBilling({
            ...billing,
            email: e.target.value,
          })
        }
      />

      <input
        placeholder="Phone Number"
        className="border p-2 w-full"
        value={billing.phone}
        onChange={(e) =>
          setBilling({
            ...billing,
            phone: e.target.value,
          })
        }
      />

      <div className="flex gap-4">

        <button
          onClick={() => setStep(1)}
          className="border px-4 py-2 rounded"
        >
          Back
        </button>

        <button
          onClick={() => setStep(3)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Continue
        </button>

      </div>

    </div>
  )}

  {step === 3 && (
    <div className="space-y-4">

      <h2 className="text-2xl font-bold">
        Payment Information
      </h2>

      <input
        placeholder="Card Number"
        className="border p-2 w-full"
        value={payment.cardNumber}
        onChange={(e) =>
          setPayment({
            ...payment,
            cardNumber: e.target.value,
          })
        }
      />

      <input
        placeholder="Expiry Date"
        className="border p-2 w-full"
        value={payment.expiry}
        onChange={(e) =>
          setPayment({
            ...payment,
            expiry: e.target.value,
          })
        }
      />

      <input
        placeholder="CVV"
        className="border p-2 w-full"
        value={payment.cvv}
        onChange={(e) =>
          setPayment({
            ...payment,
            cvv: e.target.value,
          })
        }
      />

      <div className="flex gap-4">

        <button
          onClick={() => setStep(2)}
          className="border px-4 py-2 rounded"
        >
          Back
        </button>

        <button
          onClick={() =>
            alert("Order Placed Successfully!")
          }
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Place Order
        </button>

      </div>

    </div>
  )}
</main>


);
}

"use client";
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FaPaypal, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Lock } from "lucide-react";

export default function RuixenPaymentCard() {
  const [form, setForm] = useState({
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handlePayment = async () => {
    setError("");
    setSuccess("");

    if (
      !form.cardholderName ||
      !form.cardNumber ||
      !form.expiryDate ||
      !form.cvv
    ) {
      setError("Please fill in all payment details.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess("Payment completed successfully.");
        setForm({
          cardholderName: "",
          cardNumber: "",
          expiryDate: "",
          cvv: "",
        });
      } else {
        setError("Payment failed. Please try again.");
      }
    } catch {
      setError("Unable to connect to payment service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 px-4">
      <Card className="w-full max-w-md rounded-2xl bg-neutral-900 border border-neutral-800 shadow-xl">
        <CardContent className="p-8 space-y-6">
          {/* Header */}
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold text-white">
              Checkout
            </h1>
            <p className="text-sm text-neutral-400 flex items-center gap-1">
              <Lock size={14} /> Secure payment
            </p>
          </div>

          {/* Payment providers */}
          <div className="grid grid-cols-3 gap-3">
            <Button
              variant="outline"
              className="h-14  border-neutral-700 bg-white   hover:bg-lime-400"
            >
              <FaPaypal size={22} />
            </Button>
            <Button
              variant="outline"
              className="h-14 border-neutral-700 bg-white  hover:bg-lime-400"
            >
              <FaApple size={22} />
            </Button>
            <Button
              variant="outline"
              className="h-14 border-neutral-700 bg-white hover:bg-lime-400"
            >
              <FcGoogle size={24} />
            </Button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 text-xs text-neutral-500">
            <span className="flex-1 h-px bg-neutral-800" />
            Or pay with card
            <span className="flex-1 h-px bg-neutral-800" />
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <Label className="text-sm text-neutral-300">
                Cardholder name
              </Label>
              <Input
                name="cardholderName"
                value={form.cardholderName}
                onChange={handleChange}
                placeholder="John Doe"
                className="mt-1 bg-neutral-950 border-neutral-800 text-white focus:border-neutral-600"
              />
            </div>

            <div>
              <Label className="text-sm text-neutral-300">
                Card number
              </Label>
              <Input
                name="cardNumber"
                value={form.cardNumber}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                inputMode="numeric"
                className="mt-1 bg-neutral-950 border-neutral-800 text-white tracking-wide"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <Label className="text-sm text-neutral-300">
                  Expiry
                </Label>
                <Input
                  name="expiryDate"
                  value={form.expiryDate}
                  onChange={handleChange}
                  placeholder="MM / YY"
                  className="mt-1 bg-neutral-950 border-neutral-800 text-white"
                />
              </div>

              <div className="w-28">
                <Label className="text-sm text-neutral-300">
                  CVV
                </Label>
                <Input
                  name="cvv"
                  value={form.cvv}
                  onChange={handleChange}
                  type="password"
                  placeholder="•••"
                  className="mt-1 bg-neutral-950 border-neutral-800 text-white"
                />
              </div>
            </div>
          </div>

          {/* Messages */}
          {error && (
            <p className="text-sm text-red-500 text-center">
              {error}
            </p>
          )}
          {success && (
            <p className="text-sm text-green-500 text-center">
              {success}
            </p>
          )}

          {/* CTA */}
          <Button
            onClick={handlePayment}
            disabled={loading}
            className="w-full h-12 font-medium w-full h-12 font-semibold text-base
  bg-white text-black
  hover:bg-lime-500
  shadow-[0_0_18px_rgba(57,255,20,0.45)]
  transition"
          >
            {loading ? "Processing…" : "Pay now"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

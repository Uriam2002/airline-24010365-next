"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

function CancelPageContent() {
    const searchParams = useSearchParams();

    const [reference, setReference] = useState("");
    const [cancelledBooking, setCancelledBooking] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const referenceFromUrl = searchParams.get("reference");

        if (referenceFromUrl) {
            setReference(referenceFromUrl);
        }
    }, [searchParams]);

    async function handleCancelBooking() {
        setMessage("");
        setError("");
        setCancelledBooking(null);

        if (!reference.trim()) {
            setError("Please enter a booking reference.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `/api/bookings/${encodeURIComponent(reference.trim())}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to cancel booking.");
                return;
            }

            setCancelledBooking(data.booking);
            setMessage(data.message);
            setReference("");
        } catch (error) {
            setError("Something went wrong while cancelling the booking.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-900">
            <section className="mx-auto max-w-4xl">
                <div className="mb-8 rounded-2xl bg-slate-900 p-8 text-white shadow">
                    <a
                        href="/"
                        className="mb-5 inline-block rounded-xl bg-white px-4 py-2 font-semibold text-slate-900 hover:bg-slate-200"
                    >
                        ← Back to Home
                    </a>

                    <h1 className="mb-3 text-3xl font-bold">Cancel Booking</h1>

                    <p className="text-slate-200">
                        Enter your booking reference to cancel an existing booking.
                    </p>
                </div>

                <section className="rounded-2xl bg-white p-6 shadow">
                    <label className="mb-2 block font-semibold text-slate-800">
                        Booking reference
                    </label>

                    <div className="flex flex-col gap-3 md:flex-row">
                        <input
                            type="text"
                            value={reference}
                            onChange={(event) => setReference(event.target.value)}
                            placeholder="e.g. DFA-483920"
                            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900"
                        />

                        <button
                            type="button"
                            onClick={handleCancelBooking}
                            className="rounded-xl bg-red-700 px-6 py-3 font-semibold text-white hover:bg-red-800"
                        >
                            {loading ? "Cancelling..." : "Cancel Booking"}
                        </button>
                    </div>

                    <p className="mt-3 text-sm text-slate-500">
                        You can find your booking reference on the invoice summary after
                        making a booking.
                    </p>

                    {error && (
                        <div className="mt-5 rounded-xl bg-red-100 p-4 text-red-800">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="mt-5 rounded-xl bg-green-100 p-4 text-green-800">
                            {message}
                        </div>
                    )}
                </section>

                {cancelledBooking && (
                    <section className="mt-6 rounded-2xl bg-white p-6 shadow">
                        <h2 className="mb-4 text-2xl font-bold">
                            Cancelled Booking Summary
                        </h2>

                        <div className="space-y-3 text-slate-700">
                            <p>
                                <span className="font-semibold">Booking Reference:</span>{" "}
                                {cancelledBooking.reference}
                            </p>

                            <p>
                                <span className="font-semibold">Passenger:</span>{" "}
                                {cancelledBooking.passengerName}
                            </p>

                            <p>
                                <span className="font-semibold">Flight:</span>{" "}
                                {cancelledBooking.flightNumber} · {cancelledBooking.aircraft}
                            </p>

                            <p>
                                <span className="font-semibold">Route:</span>{" "}
                                {cancelledBooking.fromName} to {cancelledBooking.toName}
                            </p>

                            <p>
                                <span className="font-semibold">Departure:</span>{" "}
                                {cancelledBooking.departureDate} at{" "}
                                {cancelledBooking.departureTime}
                            </p>

                            <p>
                                <span className="font-semibold">Price:</span> $
                                {cancelledBooking.price}
                            </p>
                        </div>
                    </section>
                )}

                <div className="mt-8 flex flex-wrap gap-4">
                    <a
                        href="/"
                        className="font-semibold text-blue-800 hover:text-blue-900"
                    >
                        ← Back to home
                    </a>

                    <a
                        href="/bookings"
                        className="font-semibold text-blue-800 hover:text-blue-900"
                    >
                        View bookings
                    </a>
                </div>
            </section>
        </main>
    );
}

export default function CancelPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-900">
                    <section className="mx-auto max-w-4xl rounded-2xl bg-white p-8 shadow">
                        <p className="font-semibold text-slate-700">
                            Loading cancellation page...
                        </p>
                    </section>
                </main>
            }
        >
            <CancelPageContent />
        </Suspense>
    );
}
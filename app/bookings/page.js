"use client";

import { useState } from "react";

export default function BookingsPage() {
    const [searchEmail, setSearchEmail] = useState("");
    const [filteredBookings, setFilteredBookings] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSearch() {
        setError("");
        setLoading(true);
        setHasSearched(false);

        if (!searchEmail.trim()) {
            setError("Please enter an email address.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `/api/bookings?email=${encodeURIComponent(searchEmail)}`
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to fetch bookings.");
                return;
            }

            setFilteredBookings(data);
            setHasSearched(true);
        } catch (error) {
            setError("Something went wrong while searching for bookings.");
        } finally {
            setLoading(false);
        }
    }

    function clearSearch() {
        setSearchEmail("");
        setFilteredBookings([]);
        setHasSearched(false);
        setError("");
    }

    return (
        <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-900">
            <section className="mx-auto max-w-6xl">
                <div className="mb-8 rounded-2xl bg-slate-900 p-8 text-white shadow">
                    <a
                        href="/"
                        className="mb-5 inline-block rounded-xl bg-white px-4 py-2 font-semibold text-slate-900 hover:bg-slate-200"
                    >
                        ← Back to Home
                    </a>

                    <h1 className="mb-3 text-3xl font-bold">Find My Bookings</h1>

                    <p className="text-slate-200">
                        Enter your email address to find all flights booked under your name.
                    </p>
                </div>

                <section className="mb-8 rounded-2xl bg-white p-6 shadow">
                    <label className="mb-2 block font-semibold text-slate-800">
                        Email address
                    </label>

                    <div className="flex flex-col gap-3 md:flex-row">
                        <input
                            type="email"
                            value={searchEmail}
                            onChange={(event) => setSearchEmail(event.target.value)}
                            placeholder="e.g. test@email.com"
                            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900"
                        />

                        <button
                            type="button"
                            onClick={handleSearch}
                            className="rounded-xl bg-blue-800 px-6 py-3 font-semibold text-white hover:bg-blue-900"
                        >
                            {loading ? "Searching..." : "Search"}
                        </button>

                        <button
                            type="button"
                            onClick={clearSearch}
                            className="rounded-xl bg-slate-700 px-6 py-3 font-semibold text-white hover:bg-slate-900"
                        >
                            Clear
                        </button>
                    </div>

                    <p className="mt-3 text-sm text-slate-500">
                        Use the same email address you entered when making the booking.
                    </p>

                    {error && (
                        <div className="mt-5 rounded-xl bg-red-100 p-4 text-red-800">
                            {error}
                        </div>
                    )}
                </section>

                {hasSearched && (
                    <section className="mb-4 rounded-xl bg-white px-5 py-4 shadow">
                        <p className="font-semibold text-slate-800">
                            {filteredBookings.length} booking(s) found
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                            Confirmed bookings can still be cancelled. Cancelled bookings are
                            shown for record keeping.
                        </p>
                    </section>
                )}

                <div className="grid gap-5">
                    {filteredBookings.map((booking) => {
                        const isCancelled = booking.status === "cancelled";

                        return (
                            <article
                                key={booking.reference}
                                className={`rounded-2xl bg-white p-6 shadow ${
                                    isCancelled ? "opacity-75" : ""
                                }`}
                            >
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <p className="text-sm font-semibold text-blue-800">
                                                Booking Reference: {booking.reference}
                                            </p>

                                            <span
                                                className={`rounded-full px-3 py-1 text-sm font-semibold ${
                                                    isCancelled
                                                        ? "bg-red-100 text-red-800"
                                                        : "bg-green-100 text-green-800"
                                                }`}
                                            >
                        {isCancelled ? "Cancelled" : "Confirmed"}
                      </span>
                                        </div>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {booking.fromName} to {booking.toName}
                                        </h2>

                                        <div className="mt-3 space-y-1 text-slate-700">
                                            <p>
                                                <span className="font-semibold">Passenger:</span>{" "}
                                                {booking.passengerName}
                                            </p>

                                            <p>
                                                <span className="font-semibold">Flight:</span>{" "}
                                                {booking.flightNumber} · {booking.aircraft}
                                            </p>

                                            <p>
                                                <span className="font-semibold">Departure:</span>{" "}
                                                {booking.departureDate} at {booking.departureTime}
                                            </p>

                                            <p>
                                                <span className="font-semibold">Arrival:</span>{" "}
                                                {booking.arrivalDate} at {booking.arrivalTime}
                                            </p>

                                            <p>
                                                <span className="font-semibold">Email:</span>{" "}
                                                {booking.email}
                                            </p>

                                            {isCancelled && booking.cancelledAt && (
                                                <p className="text-red-700">
                                                    <span className="font-semibold">Cancelled at:</span>{" "}
                                                    {new Date(booking.cancelledAt).toLocaleString()}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="text-left md:text-right">
                                        <p className="text-sm font-semibold text-slate-500">
                                            Total
                                        </p>

                                        <p className="text-3xl font-bold text-slate-900">
                                            ${booking.price}
                                        </p>

                                        {!isCancelled && (
                                            <a
                                                href={`/cancel?reference=${encodeURIComponent(booking.reference)}`}
                                                className="mt-4 inline-block rounded-xl bg-red-700 px-5 py-3 font-semibold text-white hover:bg-red-800"
                                            >
                                                Cancel Booking
                                            </a>
                                        )}

                                        {isCancelled && (
                                            <p className="mt-4 rounded-xl bg-slate-100 px-5 py-3 font-semibold text-slate-600">
                                                Already Cancelled
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}

                    {hasSearched && filteredBookings.length === 0 && (
                        <div className="rounded-2xl bg-white p-8 text-center shadow">
                            <h2 className="text-2xl font-bold text-slate-900">
                                No bookings found
                            </h2>

                            <p className="mt-2 text-slate-600">
                                Check that the email address matches the one used when booking.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
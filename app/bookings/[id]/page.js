"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function BookingPage() {
    const params = useParams();

    const [flight, setFlight] = useState(null);
    const [loading, setLoading] = useState(true);

    const [passengerName, setPassengerName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    const [booking, setBooking] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchFlight() {
            try {
                const response = await fetch(`/api/flights/${params.id}`);
                const data = await response.json();

                if (!response.ok) {
                    setError(data.message || "Flight not found.");
                    return;
                }

                setFlight(data);
            } catch (error) {
                setError("Failed to load flight details.");
            } finally {
                setLoading(false);
            }
        }

        if (params.id) {
            fetchFlight();
        }
    }, [params.id]);

    function createBookingReference() {
        const randomNumber = Math.floor(100000 + Math.random() * 900000);
        return `DFA-${randomNumber}`;
    }

    async function handleConfirmBooking() {
        setError("");

        if (!passengerName || !email || !phone) {
            setError("Please fill in passenger name, email address, and phone number.");
            return;
        }

        try {
            const response = await fetch("/api/bookings", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    flightId: flight.id,
                    passengerName,
                    email,
                    phone,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to create booking.");
                return;
            }

            setBooking(data);
        } catch (error) {
            setError("Something went wrong while creating the booking.");
        }
    }

    if (loading) {
        return (
            <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-900">
                <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 text-center shadow">
                    <p className="font-semibold text-slate-700">
                        Loading flight details...
                    </p>
                </section>
            </main>
        );
    }

    if (!flight) {
        return (
            <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-900">
                <section className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow">
                    <h1 className="text-3xl font-bold">Flight not found</h1>

                    <p className="mt-3 text-slate-600">
                        The flight you are trying to book could not be found.
                    </p>

                    {error && (
                        <div className="mt-5 rounded-xl bg-red-100 p-4 text-red-800">
                            {error}
                        </div>
                    )}

                    <a
                        href="/flights"
                        className="mt-6 inline-block rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900"
                    >
                        Back to Flights
                    </a>
                </section>
            </main>
        );
    }

    if (booking) {
        return (
            <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-900">
                <section className="mx-auto max-w-4xl">
                    <div className="mb-8 rounded-2xl bg-green-800 p-8 text-white shadow">
                        <h1 className="mb-3 text-3xl font-bold">Booking Confirmed</h1>
                        <p className="text-green-100">
                            Your booking has been created successfully.
                        </p>
                    </div>

                    <section className="rounded-2xl bg-white p-8 shadow">
                        <h2 className="mb-6 text-2xl font-bold">Invoice Summary</h2>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div className="space-y-3">
                                <p>
                                    <span className="font-semibold">Booking Reference:</span>{" "}
                                    {booking.reference}
                                </p>

                                <p>
                                    <span className="font-semibold">Passenger:</span>{" "}
                                    {booking.passengerName}
                                </p>

                                <p>
                                    <span className="font-semibold">Email:</span> {booking.email}
                                </p>

                                <p>
                                    <span className="font-semibold">Phone:</span> {booking.phone}
                                </p>
                            </div>

                            <div className="space-y-3">
                                <p>
                                    <span className="font-semibold">Flight:</span>{" "}
                                    {booking.flightNumber}
                                </p>

                                <p>
                                    <span className="font-semibold">Route:</span>{" "}
                                    {booking.fromName} to {booking.toName}
                                </p>

                                <p>
                                    <span className="font-semibold">Departure:</span>{" "}
                                    {booking.departureDate} at {booking.departureTime}
                                </p>

                                <p>
                                    <span className="font-semibold">Arrival:</span>{" "}
                                    {booking.arrivalDate} at {booking.arrivalTime}
                                </p>

                                <p className="text-2xl font-bold">Total: ${booking.price}</p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a
                                href="/flights"
                                className="rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900"
                            >
                                Book Another Flight
                            </a>

                            <a
                                href="/bookings"
                                className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-50"
                            >
                                View My Bookings
                            </a>
                        </div>
                    </section>
                </section>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-100 px-6 py-10 text-slate-900">
            <section className="mx-auto max-w-4xl">
                <div className="mb-8 rounded-2xl bg-slate-900 p-8 text-white shadow">
                    <a
                        href="/flights"
                        className="mb-5 inline-block rounded-xl bg-white px-4 py-2 font-semibold text-slate-900 hover:bg-slate-200"
                    >
                        ← Back to Flights
                    </a>

                    <h1 className="mb-3 text-3xl font-bold">Book Flight</h1>
                    <p className="text-slate-200">
                        Review the flight details and enter passenger information.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    <section className="rounded-2xl bg-white p-6 shadow">
                        <p className="text-sm font-semibold text-blue-800">
                            {flight.flightNumber} · {flight.aircraft}
                        </p>

                        <h2 className="mt-2 text-2xl font-bold">
                            {flight.fromName} to {flight.toName}
                        </h2>

                        <div className="mt-5 space-y-3 text-slate-700">
                            <p>
                                <span className="font-semibold">Departure:</span>{" "}
                                {flight.departureDate} at {flight.departureTime}
                            </p>

                            <p>
                                <span className="font-semibold">Arrival:</span>{" "}
                                {flight.arrivalDate} at {flight.arrivalTime}
                            </p>

                            <p>
                                <span className="font-semibold">Route:</span> {flight.from} to{" "}
                                {flight.to}
                            </p>

                            <p>
                                <span className="font-semibold">Capacity:</span>{" "}
                                {flight.capacity} passengers
                            </p>

                            <p>
                                <span className="font-semibold">Price:</span> ${flight.price}
                            </p>
                        </div>
                    </section>

                    <section className="rounded-2xl bg-white p-6 shadow">
                        <h2 className="mb-4 text-2xl font-bold">Passenger Details</h2>

                        {error && (
                            <div className="mb-4 rounded-xl bg-red-100 p-3 text-red-800">
                                {error}
                            </div>
                        )}

                        <form className="space-y-4">
                            <div>
                                <label className="mb-2 block font-semibold">
                                    Passenger name
                                </label>
                                <input
                                    type="text"
                                    value={passengerName}
                                    onChange={(event) => setPassengerName(event.target.value)}
                                    placeholder="e.g. William Michael"
                                    className="w-full rounded-xl border border-slate-300 p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    placeholder="e.g. william@email.com"
                                    className="w-full rounded-xl border border-slate-300 p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-semibold">
                                    Phone number
                                </label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(event) => setPhone(event.target.value)}
                                    placeholder="e.g. 021 123 4567"
                                    className="w-full rounded-xl border border-slate-300 p-3"
                                />
                            </div>

                            <button
                                type="button"
                                onClick={handleConfirmBooking}
                                className="w-full rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900"
                            >
                                Confirm Booking
                            </button>
                        </form>
                    </section>
                </div>
            </section>
        </main>
    );
}
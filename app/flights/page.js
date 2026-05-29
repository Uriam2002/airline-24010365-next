"use client";

import { useEffect, useState } from "react";

export default function FlightsPage() {
    const [flights, setFlights] = useState([]);
    const [loading, setLoading] = useState(true);

    const [from, setFrom] = useState("");
    const [to, setTo] = useState("");
    const [date, setDate] = useState("");

    useEffect(() => {
        async function fetchFlights() {
            try {
                const response = await fetch("/api/flights");
                const data = await response.json();

                setFlights(data);
            } catch (error) {
                console.error("Failed to fetch flights:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchFlights();
    }, []);

    const filteredFlights = flights.filter((flight) => {
        const matchesFrom = from === "" || flight.from === from;
        const matchesTo = to === "" || flight.to === to;
        const matchesDate = date === "" || flight.departureDate === date;

        return matchesFrom && matchesTo && matchesDate;
    });

    function clearSearch() {
        setFrom("");
        setTo("");
        setDate("");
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

                    <h1 className="mb-3 text-3xl font-bold">Search Flights</h1>

                    <p className="text-slate-200">
                        Search scheduled flights by departure airport, destination, and date.
                    </p>
                </div>

                <form className="mb-8 grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-4">
                    <div>
                        <label className="mb-2 block font-semibold text-slate-800">
                            From
                        </label>

                        <select
                            value={from}
                            onChange={(event) => setFrom(event.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900"
                        >
                            <option value="">Any departure</option>
                            <option value="NZNE">Dairy Flat</option>
                            <option value="YSSY">Sydney</option>
                            <option value="NZRO">Rotorua</option>
                            <option value="NZGB">Claris</option>
                            <option value="NZCI">Tuuta</option>
                            <option value="NZTL">Lake Tekapo</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold text-slate-800">
                            To
                        </label>

                        <select
                            value={to}
                            onChange={(event) => setTo(event.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900"
                        >
                            <option value="">Any destination</option>
                            <option value="NZNE">Dairy Flat</option>
                            <option value="YSSY">Sydney</option>
                            <option value="NZRO">Rotorua</option>
                            <option value="NZGB">Claris</option>
                            <option value="NZCI">Tuuta</option>
                            <option value="NZTL">Lake Tekapo</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block font-semibold text-slate-800">
                            Departure date
                        </label>

                        <input
                            type="date"
                            value={date}
                            onChange={(event) => setDate(event.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-slate-900"
                        />
                    </div>

                    <div className="flex items-end gap-3">
                        <button
                            type="button"
                            className="w-full rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900"
                        >
                            Search
                        </button>

                        <button
                            type="button"
                            onClick={clearSearch}
                            className="w-full rounded-xl bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-900"
                        >
                            Clear
                        </button>
                    </div>
                </form>

                {loading ? (
                    <div className="rounded-2xl bg-white p-8 text-center shadow">
                        <p className="font-semibold text-slate-700">Loading flights...</p>
                    </div>
                ) : (
                    <>
                        <div className="mb-4 rounded-xl bg-white px-5 py-4 shadow">
                            <p className="font-semibold text-slate-800">
                                {filteredFlights.length} flight(s) found
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                Flights are loaded from MongoDB Atlas.
                            </p>
                        </div>

                        <div className="grid gap-5">
                            {filteredFlights.map((flight) => (
                                <article
                                    key={flight.id}
                                    className="rounded-2xl bg-white p-6 shadow"
                                >
                                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-blue-800">
                                                {flight.flightNumber} · {flight.aircraft}
                                            </p>

                                            <h2 className="mt-1 text-2xl font-bold text-slate-900">
                                                {flight.fromName} to {flight.toName}
                                            </h2>

                                            <div className="mt-3 space-y-1 text-slate-700">
                                                <p>
                                                    <span className="font-semibold">Departing:</span>{" "}
                                                    {flight.departureDate} at {flight.departureTime}
                                                </p>

                                                <p>
                                                    <span className="font-semibold">Arriving:</span>{" "}
                                                    {flight.arrivalDate} at {flight.arrivalTime}
                                                </p>

                                                <p className="text-sm text-slate-500">
                                                    {flight.from} to {flight.to} ·{" "}
                                                    {flight.seatsRemaining} of {flight.capacity} seats
                                                    remaining
                                                </p>
                                            </div>
                                        </div>

                                        <div className="text-left md:text-right">
                                            <p className="text-sm font-semibold text-slate-500">
                                                Price
                                            </p>

                                            <p className="text-3xl font-bold text-slate-900">
                                                ${flight.price}
                                            </p>

                                            {flight.seatsRemaining > 0 ? (
                                                <a
                                                    href={`/bookings/${flight.id}`}
                                                    className="mt-4 inline-block rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900"
                                                >
                                                    Book Flight
                                                </a>
                                            ) : (
                                                <button
                                                    type="button"
                                                    disabled
                                                    className="mt-4 inline-block rounded-xl bg-slate-400 px-5 py-3 font-semibold text-white"
                                                >
                                                    Flight Full
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            ))}

                            {filteredFlights.length === 0 && (
                                <div className="rounded-2xl bg-white p-8 text-center shadow">
                                    <h2 className="text-2xl font-bold text-slate-900">
                                        No flights found
                                    </h2>

                                    <p className="mt-2 text-slate-600">
                                        Try changing the departure, destination, or date.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={clearSearch}
                                        className="mt-5 rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900"
                                    >
                                        Clear Search
                                    </button>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </section>
        </main>
    );
}
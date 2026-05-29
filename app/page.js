export default function Home() {
  return (
      <main className="min-h-screen bg-slate-100 text-slate-900">
        <section className="mx-auto max-w-5xl px-6 py-16">
          <div className="rounded-3xl bg-white p-10 shadow-lg">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
              Dairy Flat Airlines
            </p>

            <h1 className="mb-4 text-4xl font-bold">
              Private regional flights from Dairy Flat Airport
            </h1>

            <p className="mb-8 max-w-2xl text-lg text-slate-600">
              Search scheduled flights, book a seat, cancel a booking, or view all
              flights connected to a passenger.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                  href="/flights"
                  className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Search Flights
              </a>

              <a
                  href="/bookings"
                  className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-50"
              >
                Find My Bookings
              </a>

              <a
                  href="/cancel"
                  className="rounded-xl border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-50"
              >
                Cancel Booking
              </a>
            </div>
          </div>
        </section>
      </main>
  );
}
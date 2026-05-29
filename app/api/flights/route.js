import { getDb } from "@/lib/mongodb";

export async function GET() {
    try {
        const db = await getDb();

        const flights = await db
            .collection("flights")
            .find({})
            .sort({ departureDate: 1, departureTime: 1 })
            .toArray();

        const flightsWithSeats = await Promise.all(
            flights.map(async (flight) => {
                const bookedSeats = await db.collection("bookings").countDocuments({
                    flightId: flight.id,
                    status: "confirmed",
                });

                return {
                    ...flight,
                    bookedSeats,
                    seatsRemaining: flight.capacity - bookedSeats,
                };
            })
        );

        return Response.json(flightsWithSeats);
    } catch (error) {
        return Response.json(
            {
                message: "Failed to fetch flights",
                error: error.message,
            },
            { status: 500 }
        );
    }
}
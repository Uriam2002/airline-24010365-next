import { getDb } from "@/lib/mongodb";

export async function GET() {
    try {
        const db = await getDb();

        const flights = await db
            .collection("flights")
            .find({})
            .sort({ departureDate: 1, departureTime: 1 })
            .toArray();

        const bookingCounts = await db
            .collection("bookings")
            .aggregate([
                {
                    $match: {
                        status: "confirmed",
                    },
                },
                {
                    $group: {
                        _id: "$flightId",
                        bookedSeats: { $sum: 1 },
                    },
                },
            ])
            .toArray();

        const bookingCountMap = {};

        bookingCounts.forEach((booking) => {
            bookingCountMap[booking._id] = booking.bookedSeats;
        });

        const flightsWithSeats = flights.map((flight) => {
            const bookedSeats = bookingCountMap[flight.id] || 0;

            return {
                ...flight,
                bookedSeats,
                seatsRemaining: flight.capacity - bookedSeats,
            };
        });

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
import { getDb } from "@/lib/mongodb";

export async function GET(request, { params }) {
    try {
        const { id } = await params;

        const db = await getDb();

        const flight = await db.collection("flights").findOne({ id });

        if (!flight) {
            return Response.json(
                { message: "Flight not found" },
                { status: 404 }
            );
        }

        const bookedSeats = await db.collection("bookings").countDocuments({
            flightId: flight.id,
            status: "confirmed",
        });

        const flightWithSeats = {
            ...flight,
            bookedSeats,
            seatsRemaining: flight.capacity - bookedSeats,
        };

        return Response.json(flightWithSeats);
    } catch (error) {
        return Response.json(
            {
                message: "Failed to fetch flight",
                error: error.message,
            },
            { status: 500 }
        );
    }
}
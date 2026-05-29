import { getDb } from "@/lib/mongodb";

function createBookingReference() {
    const randomNumber = Math.floor(100000 + Math.random() * 900000);
    return `DFA-${randomNumber}`;
}

export async function GET(request) {
    try {
        const db = await getDb();

        const { searchParams } = new URL(request.url);
        const email = searchParams.get("email");

        let query = {};

        if (email) {
            query.email = email.toLowerCase().trim();
        }

        const bookings = await db
            .collection("bookings")
            .find(query)
            .sort({ createdAt: -1 })
            .toArray();

        return Response.json(bookings);
    } catch (error) {
        return Response.json(
            {
                message: "Failed to fetch bookings",
                error: error.message,
            },
            { status: 500 }
        );
    }
}

export async function POST(request) {
    try {
        const db = await getDb();
        const body = await request.json();

        const { flightId, passengerName, email, phone } = body;

        if (!flightId || !passengerName || !email || !phone) {
            return Response.json(
                { message: "Missing required booking details." },
                { status: 400 }
            );
        }

        const flight = await db.collection("flights").findOne({ id: flightId });

        if (!flight) {
            return Response.json(
                { message: "Flight not found." },
                { status: 404 }
            );
        }

        const existingBookingsCount = await db.collection("bookings").countDocuments({
            flightId,
            status: "confirmed",
        });

        if (existingBookingsCount >= flight.capacity) {
            return Response.json(
                { message: "This flight is full." },
                { status: 400 }
            );
        }

        const newBooking = {
            reference: createBookingReference(),
            flightId: flight.id,
            flightNumber: flight.flightNumber,
            aircraft: flight.aircraft,
            from: flight.from,
            fromName: flight.fromName,
            to: flight.to,
            toName: flight.toName,
            departureDate: flight.departureDate,
            departureTime: flight.departureTime,
            arrivalDate: flight.arrivalDate,
            arrivalTime: flight.arrivalTime,
            price: flight.price,
            passengerName: passengerName.trim(),
            email: email.toLowerCase().trim(),
            phone: phone.trim(),
            status: "confirmed",
            createdAt: new Date().toISOString(),
        };

        await db.collection("bookings").insertOne(newBooking);

        return Response.json(newBooking, { status: 201 });
    } catch (error) {
        return Response.json(
            {
                message: "Failed to create booking",
                error: error.message,
            },
            { status: 500 }
        );
    }
}
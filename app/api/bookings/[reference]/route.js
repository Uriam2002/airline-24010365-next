import { getDb } from "@/lib/mongodb";

export async function DELETE(request, { params }) {
    try {
        const { reference } = await params;

        const db = await getDb();

        const booking = await db.collection("bookings").findOne({
            reference: reference.toUpperCase(),
            status: "confirmed",
        });

        if (!booking) {
            return Response.json(
                { message: "No confirmed booking was found with that reference." },
                { status: 404 }
            );
        }

        await db.collection("bookings").updateOne(
            { reference: reference.toUpperCase() },
            {
                $set: {
                    status: "cancelled",
                    cancelledAt: new Date().toISOString(),
                },
            }
        );

        return Response.json({
            message: "Booking cancelled successfully.",
            booking,
        });
    } catch (error) {
        return Response.json(
            {
                message: "Failed to cancel booking.",
                error: error.message,
            },
            { status: 500 }
        );
    }
}
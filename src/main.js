import express from "express";
const app = express();

const BOOKING_API_URL = "https://66876cc30bc7155dc017a662.mockapi.io/api/dummy-data/bookingList";

app.get("/api/summary", async (req, res) => {
    try {
        const response = await fetch(BOOKING_API_URL);
        if (!response.ok) throw new Error("Gagal fetch data");
        const bookings = await response.json();

        const summary = {};
        bookings.forEach(b => {
            const room = b.roomName;
            if (!summary[room]) {
                summary[room] = { totalBooking: 0, totalParticipants: 0, totalConsumption: {} };
            }
            summary[room].totalBooking++;
            summary[room].totalParticipants += b.participants;
            if (Array.isArray(b.listConsumption)) {
                b.listConsumption.forEach(c => {
                    summary[room].totalConsumption[c.name] =
                        (summary[room].totalConsumption[c.name] || 0) + 1;
                });
            }
        });

        res.json(Object.keys(summary).map(room => ({
            roomName: room,
            totalBooking: summary[room].totalBooking,
            totalParticipants: summary[room].totalParticipants,
            consumption: summary[room].totalConsumption
        })));
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Terjadi kesalahan mengambil data" });
    }
});

app.listen(3000, () => {
    console.log(`Server running at http://localhost:3000/api/summary`);
});

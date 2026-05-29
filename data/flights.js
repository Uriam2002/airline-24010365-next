function formatDate(date) {
    return date.toISOString().split("T")[0];
}

function addDays(date, days) {
    const newDate = new Date(date);
    newDate.setUTCDate(newDate.getUTCDate() + days);
    return newDate;
}

const startDate = new Date("2026-06-01T00:00:00Z"); // Monday
const numberOfWeeks = 4;

const generatedFlights = [];

for (let week = 0; week < numberOfWeeks; week++) {
    const weekStart = addDays(startDate, week * 7);

    // Monday
    const monday = addDays(weekStart, 0);

    // Tuesday
    const tuesday = addDays(weekStart, 1);

    // Wednesday
    const wednesday = addDays(weekStart, 2);

    // Thursday
    const thursday = addDays(weekStart, 3);

    // Friday
    const friday = addDays(weekStart, 4);

    // Saturday
    const saturday = addDays(weekStart, 5);

    // Sunday
    const sunday = addDays(weekStart, 6);

    // Sydney prestige service - Friday outbound, Sunday return
    generatedFlights.push({
        id: `DFA101-${formatDate(friday)}`,
        flightNumber: "DFA101",
        aircraft: "SyberJet SJ30i",
        capacity: 6,
        from: "NZNE",
        fromName: "Dairy Flat",
        to: "YSSY",
        toName: "Sydney",
        departureDate: formatDate(friday),
        departureTime: "10:30",
        arrivalDate: formatDate(friday),
        arrivalTime: "12:20",
        fromTimezone: "Pacific/Auckland",
        toTimezone: "Australia/Sydney",
        price: 1200,
    });

    generatedFlights.push({
        id: `DFA102-${formatDate(sunday)}`,
        flightNumber: "DFA102",
        aircraft: "SyberJet SJ30i",
        capacity: 6,
        from: "YSSY",
        fromName: "Sydney",
        to: "NZNE",
        toName: "Dairy Flat",
        departureDate: formatDate(sunday),
        departureTime: "15:30",
        arrivalDate: formatDate(sunday),
        arrivalTime: "21:10",
        fromTimezone: "Australia/Sydney",
        toTimezone: "Pacific/Auckland",
        price: 1200,
    });

    // Rotorua shuttle - twice every weekday, each way
    const weekdays = [monday, tuesday, wednesday, thursday, friday];

    weekdays.forEach((day) => {
        const date = formatDate(day);

        generatedFlights.push({
            id: `DFA201-${date}`,
            flightNumber: "DFA201",
            aircraft: "Cirrus SF50",
            capacity: 4,
            from: "NZNE",
            fromName: "Dairy Flat",
            to: "NZRO",
            toName: "Rotorua",
            departureDate: date,
            departureTime: "07:00",
            arrivalDate: date,
            arrivalTime: "07:45",
            fromTimezone: "Pacific/Auckland",
            toTimezone: "Pacific/Auckland",
            price: 220,
        });

        generatedFlights.push({
            id: `DFA202-${date}`,
            flightNumber: "DFA202",
            aircraft: "Cirrus SF50",
            capacity: 4,
            from: "NZRO",
            fromName: "Rotorua",
            to: "NZNE",
            toName: "Dairy Flat",
            departureDate: date,
            departureTime: "08:30",
            arrivalDate: date,
            arrivalTime: "09:15",
            fromTimezone: "Pacific/Auckland",
            toTimezone: "Pacific/Auckland",
            price: 220,
        });

        generatedFlights.push({
            id: `DFA203-${date}`,
            flightNumber: "DFA203",
            aircraft: "Cirrus SF50",
            capacity: 4,
            from: "NZNE",
            fromName: "Dairy Flat",
            to: "NZRO",
            toName: "Rotorua",
            departureDate: date,
            departureTime: "16:30",
            arrivalDate: date,
            arrivalTime: "17:15",
            fromTimezone: "Pacific/Auckland",
            toTimezone: "Pacific/Auckland",
            price: 220,
        });

        generatedFlights.push({
            id: `DFA204-${date}`,
            flightNumber: "DFA204",
            aircraft: "Cirrus SF50",
            capacity: 4,
            from: "NZRO",
            fromName: "Rotorua",
            to: "NZNE",
            toName: "Dairy Flat",
            departureDate: date,
            departureTime: "18:00",
            arrivalDate: date,
            arrivalTime: "18:45",
            fromTimezone: "Pacific/Auckland",
            toTimezone: "Pacific/Auckland",
            price: 220,
        });
    });

    // Great Barrier Island / Claris
    const greatBarrierOutboundDays = [monday, wednesday, friday];
    const greatBarrierReturnDays = [tuesday, thursday, saturday];

    greatBarrierOutboundDays.forEach((day) => {
        const date = formatDate(day);

        generatedFlights.push({
            id: `DFA301-${date}`,
            flightNumber: "DFA301",
            aircraft: "Cirrus SF50",
            capacity: 4,
            from: "NZNE",
            fromName: "Dairy Flat",
            to: "NZGB",
            toName: "Claris, Great Barrier Island",
            departureDate: date,
            departureTime: "09:00",
            arrivalDate: date,
            arrivalTime: "09:35",
            fromTimezone: "Pacific/Auckland",
            toTimezone: "Pacific/Auckland",
            price: 180,
        });
    });

    greatBarrierReturnDays.forEach((day) => {
        const date = formatDate(day);

        generatedFlights.push({
            id: `DFA302-${date}`,
            flightNumber: "DFA302",
            aircraft: "Cirrus SF50",
            capacity: 4,
            from: "NZGB",
            fromName: "Claris, Great Barrier Island",
            to: "NZNE",
            toName: "Dairy Flat",
            departureDate: date,
            departureTime: "09:00",
            arrivalDate: date,
            arrivalTime: "09:35",
            fromTimezone: "Pacific/Auckland",
            toTimezone: "Pacific/Auckland",
            price: 180,
        });
    });

    // Chatham Islands / Tuuta
    const chathamOutboundDays = [tuesday, friday];
    const chathamReturnDays = [wednesday, saturday];

    chathamOutboundDays.forEach((day) => {
        const date = formatDate(day);

        generatedFlights.push({
            id: `DFA401-${date}`,
            flightNumber: "DFA401",
            aircraft: "HondaJet Elite",
            capacity: 5,
            from: "NZNE",
            fromName: "Dairy Flat",
            to: "NZCI",
            toName: "Tuuta, Chatham Islands",
            departureDate: date,
            departureTime: "10:00",
            arrivalDate: date,
            arrivalTime: "13:45",
            fromTimezone: "Pacific/Auckland",
            toTimezone: "Pacific/Chatham",
            price: 650,
        });
    });

    chathamReturnDays.forEach((day) => {
        const date = formatDate(day);

        generatedFlights.push({
            id: `DFA402-${date}`,
            flightNumber: "DFA402",
            aircraft: "HondaJet Elite",
            capacity: 5,
            from: "NZCI",
            fromName: "Tuuta, Chatham Islands",
            to: "NZNE",
            toName: "Dairy Flat",
            departureDate: date,
            departureTime: "11:00",
            arrivalDate: date,
            arrivalTime: "12:15",
            fromTimezone: "Pacific/Chatham",
            toTimezone: "Pacific/Auckland",
            price: 650,
        });
    });

    // Lake Tekapo - Monday outbound, Tuesday return
    generatedFlights.push({
        id: `DFA501-${formatDate(monday)}`,
        flightNumber: "DFA501",
        aircraft: "HondaJet Elite",
        capacity: 5,
        from: "NZNE",
        fromName: "Dairy Flat",
        to: "NZTL",
        toName: "Lake Tekapo",
        departureDate: formatDate(monday),
        departureTime: "11:00",
        arrivalDate: formatDate(monday),
        arrivalTime: "12:30",
        fromTimezone: "Pacific/Auckland",
        toTimezone: "Pacific/Auckland",
        price: 480,
    });

    generatedFlights.push({
        id: `DFA502-${formatDate(tuesday)}`,
        flightNumber: "DFA502",
        aircraft: "HondaJet Elite",
        capacity: 5,
        from: "NZTL",
        fromName: "Lake Tekapo",
        to: "NZNE",
        toName: "Dairy Flat",
        departureDate: formatDate(tuesday),
        departureTime: "10:00",
        arrivalDate: formatDate(tuesday),
        arrivalTime: "11:45",
        fromTimezone: "Pacific/Auckland",
        toTimezone: "Pacific/Auckland",
        price: 480,
    });
}

export const flights = generatedFlights;
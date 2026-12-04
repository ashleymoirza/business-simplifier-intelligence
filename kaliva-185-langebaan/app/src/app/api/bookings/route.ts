import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, room, checkIn, checkOut, guests, message } = body

    if (!name || !email || !room || !checkIn || !checkOut || !guests) {
      return Response.json({ error: 'Missing required fields.' }, { status: 400 })
    }

    const inDate = new Date(checkIn)
    const outDate = new Date(checkOut)
    if (isNaN(inDate.getTime()) || isNaN(outDate.getTime()) || outDate <= inDate) {
      return Response.json({ error: 'Invalid check-in / check-out dates.' }, { status: 400 })
    }

    const booking = await prisma.bookingRequest.create({
      data: {
        name: String(name),
        email: String(email).toLowerCase(),
        phone: phone ? String(phone) : null,
        room: String(room),
        checkIn: inDate,
        checkOut: outDate,
        guests: Number(guests),
        message: message ? String(message) : null,
      },
    })

    return Response.json({ success: true, id: booking.id })
  } catch (error) {
    console.error('Booking error:', error)
    return Response.json({ error: 'Could not save booking.' }, { status: 500 })
  }
}

export async function GET() {
  try {
    const bookings = await prisma.bookingRequest.findMany({ orderBy: { createdAt: 'desc' } })
    return Response.json({ bookings })
  } catch (error) {
    console.error('Booking fetch error:', error)
    return Response.json({ error: 'Could not load bookings.' }, { status: 500 })
  }
}
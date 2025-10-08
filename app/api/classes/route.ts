import { NextResponse } from "next/server"

// Mock data - replace with actual database queries
const mockClasses = [
  {
    id: "1",
    title: "Yoga Flow",
    description: "Enchaînements fluides pour améliorer flexibilité et équilibre",
    category: "Yoga",
    level: "Débutant",
    duration: 60,
    maxSpots: 15,
    imageUrl: "/yoga-class.png",
  },
  {
    id: "2",
    title: "HIIT Intense",
    description: "Entraînement par intervalles à haute intensité",
    category: "Cardio",
    level: "Avancé",
    duration: 45,
    maxSpots: 12,
    imageUrl: "/hiit-workout-gym.jpg",
  },
]

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")

    // TODO: Replace with actual database query
    // const classes = await db.query('SELECT * FROM classes WHERE category = $1', [category])

    let filteredClasses = mockClasses

    if (category) {
      filteredClasses = mockClasses.filter((c) => c.category === category)
    }

    return NextResponse.json({
      success: true,
      data: filteredClasses,
    })
  } catch (error) {
    console.error("[v0] Error fetching classes:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch classes",
      },
      { status: 500 },
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // TODO: Validate request body
    // TODO: Check user permissions (admin/coach only)
    // TODO: Insert into database

    return NextResponse.json({
      success: true,
      message: "Class created successfully",
      data: { id: "new-class-id", ...body },
    })
  } catch (error) {
    console.error("[v0] Error creating class:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create class",
      },
      { status: 500 },
    )
  }
}

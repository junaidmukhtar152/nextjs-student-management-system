import connectDB from "@/lib/mongodb";
import Student from "@/lib/models/Student";
export async function GET() {
  try {
    await connectDB();

    const students = await Student.find();

    return Response.json({
      message: "Students fetched successfully!",
      students,
    });

  } catch (error) {
    return Response.json(
      {
        message: "Failed to fetch students!",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    // Validate required fields
    if (
      !body.name ||
      !body.email ||
      !body.age ||
      !body.department
    ) {
      return Response.json(
        {
          message: "All fields are required!",
        },
        { status: 400 }
      );
    }

    const student = await Student.create(body);

    return Response.json(
      {
        message: "Student added successfully!",
        student,
      },
      { status: 201 }
    );

  } catch (error) {

  if (error.name === "ValidationError" || error.name === "CastError") {
    return Response.json(
      {
        message: "Invalid student data!",
        error: error.message,
      },
      { status: 400 }
    );
  }

  return Response.json(
    {
      message: "Failed to add student!",
      error: error.message,
    },
    { status: 500 }
  );
}
}

export async function PUT(request) {
  try {
    await connectDB();

    const body = await request.json();

    const { id, ...updateData } = body;

    if (!id) {
      return Response.json(
        { message: "Student ID is required!" },
        { status: 400 }
      );
    }

    const student = await Student.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!student) {
      return Response.json(
        { message: "Student not found!" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Student updated successfully!",
      student,
    });

  } catch (error) {
    return Response.json(
      {
        message: "Failed to update student!",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
export async function DELETE(request) {
  try {
    await connectDB();

    const body = await request.json();

    if (!body.id) {
      return Response.json(
        { message: "Student ID is required!" },
        { status: 400 }
      );
    }

    const student = await Student.findByIdAndDelete(body.id);

    if (!student) {
      return Response.json(
        { message: "Student not found!" },
        { status: 404 }
      );
    }

    return Response.json({
      message: "Student deleted successfully!",
      student,
    });

  } catch (error) {
    return Response.json(
      {
        message: "Failed to delete student!",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
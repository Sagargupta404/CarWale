import ConnectDB from "@/lib/ConnectDB";
import TestDrive from "@/models/TestDrive";

export async function DELETE(req, { params }) {
  try {
    await ConnectDB();

    const { id } =  await params;
    const deleted = await TestDrive.findByIdAndDelete(id);

    if (!deleted) {
      return new Response(
        JSON.stringify({ success: false, message: "Booking not found" }),
        { status: 404 }
      );
    }

    return new Response(
      JSON.stringify({ success: true, message: "Booking cancelled" }),
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error cancelling booking:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to cancel booking" }),
      { status: 500 }
    );
  }
}

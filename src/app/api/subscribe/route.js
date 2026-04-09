// import { NextResponse } from "next/server";
// import { connectDB } from "@/lib/mongodb";
// import Subscriber from "@/models/Subscriber";

// export async function POST(req) {
//   try {
//     await connectDB();

//     const { email } = await req.json();

//     if (!email || !email.includes("@")) {
//       return NextResponse.json(
//         { message: "Invalid email address" },
//         { status: 400 }
//       );
//     }

//     const exists = await Subscriber.findOne({ email });

//     if (exists) {
//       return NextResponse.json(
//         { message: "Email already subscribed" },
//         { status: 409 }
//       );
//     }

//     await Subscriber.create({ email });

//     return NextResponse.json(
//       { message: "Subscribed Successfully" },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.log(error);
//     return NextResponse.json(
//       { message: "Server error", error: error.message },
//       { status: 500 }
//     );
//   }
// }

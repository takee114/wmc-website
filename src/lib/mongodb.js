// import { MongoClient } from 'mongodb';

// if (!process.env.MONGODB_URI) {
//   throw new Error('Invalid/Missing environment variable: "MONGODB_URI"');
// }

// const uri = process.env.MONGODB_URI;
// const options = {};

// let client;
// let clientPromise;

// if (process.env.NODE_ENV === "development") {
//   if (!global._mongoClientPromise) {
//     client = new MongoClient(uri, options);
//     global._mongoClientPromise = client.connect();
//   }
//   clientPromise = global._mongoClientPromise;
// } else {
//   client = new MongoClient(uri, options);
//   clientPromise = client.connect();
// }

// export default clientPromise;

// // 🔹 Get a database instance
// export async function getDb() {
//   const client = await clientPromise;
//   return client.db();
// }

// // 🔹 Only ensure collection & index ONCE
// let appointmentsCollectionEnsured = false;

// export async function ensureAppointmentsCollection(db) {
//   if (appointmentsCollectionEnsured) return; // Skip if already done

//   const collections = await db.listCollections({ name: "appointments" }).toArray();
//   if (collections.length === 0) {
//     await db.createCollection("appointments");
//     await db.collection("appointments").createIndex(
//       { doctorId: 1, appointmentDate: 1, appointmentTime: 1 },
//       { unique: true }
//     );
//     console.log("✅ Appointments collection created with index");
//   } else {
//     // Ensure index exists in case collection is already therez
//     await db.collection("appointments").createIndex(
//       { doctorId: 1, appointmentDate: 1, appointmentTime: 1 },
//       { unique: true }
//     );
//   }

//   appointmentsCollectionEnsured = true; // Mark as done
// }


import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config();

const localURI =
  `mongodb://${encodeURIComponent(process.env.MONGO_APP_USERNAME)}:${encodeURIComponent(process.env.MONGO_APP_PASSWORD)}@127.0.0.1:27018/studentDB?authSource=studentDB`;

const source = mongoose.createConnection(localURI);
const target = mongoose.createConnection(process.env.ATLAS_URI);

try {
  await Promise.all([source.asPromise(), target.asPromise()]);

  const students = await source.db
    .collection("students")
    .find({})
    .toArray();

  const existing = await target.db
    .collection("students")
    .countDocuments();

  if (existing > 0) {
    throw new Error("Atlas already contains students. Migration stopped to avoid duplicates.");
  }

  if (students.length === 0) {
    console.log("No students found in local database.");
  } else {
    await target.db.collection("students").insertMany(students);
    console.log(`${students.length} students migrated successfully!`);
  }
} catch (error) {
  console.error("Migration failed:", error.message);
  process.exitCode = 1;
} finally {
  await Promise.allSettled([source.close(), target.close()]);
}

// Populates reference data: departments and hostel/block structure.
// Run once after connecting to your DB: node seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Department from "./models/Department.js";
import Hostel from "./models/Hostel.js";
import HostelBlock from "./models/HostelBlock.js";

dotenv.config();

const departments = [
  { code: "UIT", fullName: "Unitedworld Institute of Technology", description: "Engineering & Technology" },
  { code: "UID", fullName: "Unitedworld Institute of Design", description: "Design" },
  { code: "KSD", fullName: "Karnavati School of Dentistry", description: "Dentistry" },
  { code: "UIM", fullName: "Unitedworld Institute of Management", description: "Management" },
  { code: "UWSL", fullName: "Unitedworld School of Law", description: "Law" },
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected. Seeding reference data...");

  // --- Departments ---
  for (const dept of departments) {
    await Department.findOneAndUpdate({ code: dept.code }, dept, { upsert: true, new: true });
  }
  console.log(`Seeded ${departments.length} departments.`);

  // --- Hostels ---
  const mainCampus = await Hostel.findOneAndUpdate(
    { name: "Main Campus Hostel" },
    { name: "Main Campus Hostel", campus: "main", description: "Girls hostel on the main campus" },
    { upsert: true, new: true }
  );
  const extendedCampus = await Hostel.findOneAndUpdate(
    { name: "Extended Campus Hostel" },
    { name: "Extended Campus Hostel", campus: "extended", description: "Boys hostel on the extended campus" },
    { upsert: true, new: true }
  );
  const unitedHomes = await Hostel.findOneAndUpdate(
    { name: "United Homes" },
    { name: "United Homes", campus: "united-homes", description: "Standalone hostel property with E and C blocks" },
    { upsert: true, new: true }
  );
  console.log("Seeded 3 hostels: Main Campus, Extended Campus, United Homes.");

  // --- Blocks ---
  const blocks = [
    // Main Campus Hostel — girls only, 2/3/6 sharing
    { hostel: mainCampus._id, blockName: "Girls Block", allowedGender: "female", sharingOptions: [2, 3, 6] },
    // Extended Campus Hostel — boys only, 3 sharing only
    { hostel: extendedCampus._id, blockName: "Boys Block", allowedGender: "male", sharingOptions: [3] },
    // United Homes — E Block: mixed, 4 sharing
    { hostel: unitedHomes._id, blockName: "E Block", allowedGender: "mixed", sharingOptions: [4] },
    // United Homes — C Block: mixed, 2/3/6 sharing
    { hostel: unitedHomes._id, blockName: "C Block", allowedGender: "mixed", sharingOptions: [2, 3, 6] },
  ];

  for (const block of blocks) {
    await HostelBlock.findOneAndUpdate(
      { hostel: block.hostel, blockName: block.blockName },
      block,
      { upsert: true, new: true }
    );
  }
  console.log(`Seeded ${blocks.length} hostel blocks.`);

  console.log("Done. You can now select these departments and hostel blocks from the app.");
  process.exit(0);
};

run().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});

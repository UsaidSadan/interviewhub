import mongoose from "mongoose";
import dotenv from "dotenv";
import { Company } from "../models/company.model";
import { Question } from "../models/question.model";
import { Progress } from "../models/progress.model";
import { User } from "../models/user.model";
import path from "path";

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../../.env") });

const MONGO_URI = process.env.MONGODB_URI;

if (!MONGO_URI) {
  console.error("Missing MONGODB_URI in .env");
  process.exit(1);
}

const companiesData = [
  { name: "Amazon", slug: "amazon", description: "E-commerce and cloud computing giant.", tags: ["faang", "e-commerce", "cloud"] },
  { name: "Google", slug: "google", description: "Search engine and technology leader.", tags: ["faang", "search", "adtech"] },
  { name: "Microsoft", slug: "microsoft", description: "Software and hardware corporation.", tags: ["software", "cloud", "enterprise"] },
  { name: "Adobe", slug: "adobe", description: "Creative software and digital experiences.", tags: ["creative", "software"] },
  { name: "Uber", slug: "uber", description: "Ride-hailing and logistics.", tags: ["transportation", "logistics"] },
  { name: "Atlassian", slug: "atlassian", description: "Collaboration and productivity software.", tags: ["collaboration", "b2b"] },
  { name: "Goldman Sachs", slug: "goldman-sachs", description: "Investment banking and financial services.", tags: ["finance", "banking"] },
  { name: "Oracle", slug: "oracle", description: "Database and enterprise software.", tags: ["database", "enterprise"] },
];

const questionsData = [
  {
    title: "Two Sum",
    slug: "two-sum",
    topic: "Arrays",
    difficulty: "Easy",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    tags: ["hash-table", "arrays"],
    estimatedTime: 15,
  },
  {
    title: "LRU Cache",
    slug: "lru-cache",
    topic: "Linked List",
    difficulty: "Medium",
    description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.",
    tags: ["design", "linked-list", "hash-table"],
    estimatedTime: 45,
  },
  {
    title: "Merge Intervals",
    slug: "merge-intervals",
    topic: "Arrays",
    difficulty: "Medium",
    description: "Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals.",
    tags: ["sorting", "arrays"],
    estimatedTime: 30,
  },
  {
    title: "Trapping Rain Water",
    slug: "trapping-rain-water",
    topic: "Arrays",
    difficulty: "Hard",
    description: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    tags: ["two-pointers", "dynamic-programming"],
    estimatedTime: 45,
  },
  {
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    topic: "Stack",
    difficulty: "Easy",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    tags: ["stack", "strings"],
    estimatedTime: 20,
  },
  {
    title: "Course Schedule",
    slug: "course-schedule",
    topic: "Graphs",
    difficulty: "Medium",
    description: "There are a total of numCourses courses you have to take. Return true if you can finish all courses.",
    tags: ["topological-sort", "bfs", "dfs"],
    estimatedTime: 40,
  }
];

async function seed() {
  try {
    console.log("Connecting to database...");
    await mongoose.connect(MONGO_URI!);
    console.log("Connected successfully.");

    console.log("Clearing existing data (Companies, Questions, Progress)...");
    await Company.deleteMany({});
    await Question.deleteMany({});
    await Progress.deleteMany({});
    // We do NOT delete Users to avoid clearing the admin/tester accounts.

    console.log("Seeding companies...");
    const createdCompanies = await Company.insertMany(companiesData);
    console.log(`Seeded ${createdCompanies.length} companies.`);

    console.log("Seeding questions...");
    const questionsToInsert = [];
    
    // Distribute questions somewhat randomly among companies
    for (let i = 0; i < questionsData.length; i++) {
      const q = questionsData[i];
      // Assign to 1-3 random companies
      const numCompanies = Math.floor(Math.random() * 3) + 1;
      const assignedCompanies = [...createdCompanies].sort(() => 0.5 - Math.random()).slice(0, numCompanies);
      
      for (const comp of assignedCompanies) {
        questionsToInsert.push({
          ...q,
          slug: `${q.slug}-${comp.slug}`, // ensure unique slugs across copies
          company: comp._id,
        });
      }
    }

    const createdQuestions = await Question.insertMany(questionsToInsert);
    console.log(`Seeded ${createdQuestions.length} questions.`);

    console.log("Updating totalQuestions count for companies...");
    for (const comp of createdCompanies) {
      const count = await Question.countDocuments({ company: comp._id });
      await Company.findByIdAndUpdate(comp._id, { totalQuestions: count });
    }

    console.log("Seeding complete!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seed();

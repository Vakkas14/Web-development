import mongoose from "mongoose";

export const CATEGORIES = [
  "Programming",
  "Productivity",
  "Self-Help",
  "Business",
  "Science",
  "Design",
  "Fiction",
  "Other",
];

export const STATUSES = ["Completed", "Reading", "Wishlist"];

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required."],
      trim: true,
      maxlength: 200,
    },
    author: {
      type: String,
      required: [true, "Author is required."],
      trim: true,
      maxlength: 150,
    },
    isbn: {
      type: String,
      trim: true,
      maxlength: 32,
      default: null,
    },
    category: {
      type: String,
      enum: CATEGORIES,
      default: "Programming",
    },
    status: {
      type: String,
      enum: STATUSES,
      default: "Completed",
    },
    rating: {
      type: Number,
      min: 1,
      max: 10,
      default: null,
    },
    dateRead: {
      type: Date,
      default: null,
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
    collection: "books",
  }
);

// Prevent duplicate books with the same title + author (case-insensitive)
bookSchema.index(
  { title: 1, author: 1 },
  { unique: true, collation: { locale: "en", strength: 2 } }
);
bookSchema.index({ status: 1 });
bookSchema.index({ category: 1 });
bookSchema.index({ rating: -1 });

const Book = mongoose.model("Book", bookSchema);

export default Book;

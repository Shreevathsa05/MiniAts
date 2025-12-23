import mongoose from "mongoose";

const CandidateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    skills: {
      type: [String],
      required: true,
      lowercase: true,
      index: true
    },

    yearsOfExperience: {
      type: Number,
      required: true,
      min: 0
    },

    location: {
      type: String,
      required: true,
      lowercase: true
    },

    salaryExpectation: {
      type: Number // LPA
    },

    resumeText: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Candidate", CandidateSchema);

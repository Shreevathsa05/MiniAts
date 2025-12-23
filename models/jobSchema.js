// models/Job.js
import mongoose from "mongoose";

const ScoringWeightsSchema = new mongoose.Schema(
    {
        requiredSkills: { type: Number, required: true, default: 0.5 },
        preferredSkills: { type: Number, required: true, default: 0.2 },
        experience: { type: Number, required: true, default: 0.2 },
        semantic: { type: Number, default: 0.1 }
    },
    { _id: false }
);

const JobSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },

        requiredSkills: {
            type: [String],
            required: true,
            lowercase: true,
            index: true
        },

        preferredSkills: {
            type: [String],
            lowercase: true
        },

        minExperience: {
            type: Number,
            required: true,
            min: 0
        },

        locations: {
            type: [String],
            required: true,
            lowercase: true
        },

        maxSalary: {
            type: Number // LPA
        },

        scoringWeights: {
            type: ScoringWeightsSchema,
            required: true
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model("Job", JobSchema);

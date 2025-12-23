import connectToDatabase from "@/helpers/connection";
import Candidate from "@/models/candidateSchema.js";

// GET /api/db/candidates
export async function GET() {
    await connectToDatabase();
    try {
        const candidates = await Candidate.find({});
        return new Response(JSON.stringify(candidates), {
            status: 200,
            headers: { "Content-Type": "application/json" }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    } 
}

// POST /api/db/candidates
export async function POST(request) {
    await connectToDatabase();
    try {
        const data = await request.json();
        const newCandidate = new Candidate(data);
        const savedCandidate = await newCandidate.save();  
        return new Response(JSON.stringify(savedCandidate), {
            status: 201,
            headers: { "Content-Type": "application/json" }
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 400,
            headers: { "Content-Type": "application/json" }
        });
    }  
}
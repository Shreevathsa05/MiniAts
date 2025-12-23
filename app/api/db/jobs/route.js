import connectToDatabase from "@/helpers/connection";
import Job from "@/models/jobSchema";

// GET /api/db/jobs
export async function GET() {
    await connectToDatabase();

    const jobs = await Job.find({});
    return new Response(JSON.stringify(jobs), {
        status: 200,
        headers: { "Content-Type": "application/json" }
    });
}

// POST /api/db/jobs
export async function POST(request) {
    await connectToDatabase();

    try {
        const data = await request.json();
        const newJob = new Job(data);
        const savedJob = await newJob.save();

        return new Response(JSON.stringify(savedJob), {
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

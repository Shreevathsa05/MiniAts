import connectToDatabase from "@/helpers/connection";
import Job from "@/models/jobSchema";

// Note: params is the SECOND argument, not inside the request object
export async function GET(request, { params }) {
    await connectToDatabase();
    
    try {
        // In newer Next.js versions, params must be awaited
        const { id } = await params; 

        if (!id) {
            return new Response(JSON.stringify({ error: "No ID provided" }), { status: 400 });
        }

        const job = await Job.findById(id);
        
        if (!job) {
            return new Response(JSON.stringify({ error: "Job not found" }), {
                status: 404,
                headers: { "Content-Type": "application/json" }
            });
        }

        return new Response(JSON.stringify(job), {
            status: 200,
            headers: { "Content-Type": "application/json" }
        });
    } catch (error) {
        console.error("API Error:", error);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}
"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";

export default function FindCandidatesPage() {
    const { id } = useParams();
    const router = useRouter();
    const [job, setJob] = useState(null);
    const [candidates, setCandidates] = useState([]);
    const [loading, setLoading] = useState(true);

    // Hard Filters (Can be tweaked by recruiter)
    const [filters, setFilters] = useState({
        minExp: 0,
        maxSalary: 100,
    });

    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            try {
                const [jobRes, candRes] = await Promise.all([
                    fetch(`/api/db/jobs/${id}`),
                    fetch(`/api/db/candidates`)
                ]);

                const jobData = await jobRes.json();
                const candData = await candRes.json();

                setJob(jobData);
                setCandidates(candData);

                // Initialize filters based on Job Description
                setFilters({
                    minExp: jobData.minExperience || 0,
                    maxSalary: jobData.maxSalary || 100
                });
            } catch (err) {
                console.error("Fetch error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const rankedResults = useMemo(() => {
        if (!job || !candidates.length) return [];

        return candidates
            .filter(cand => {
                // 1. HARD FILTERS (Requirement #4)
                const meetsExp = cand.yearsOfExperience >= filters.minExp;
                const meetsSalary = !cand.salaryExpectation || cand.salaryExpectation <= filters.maxSalary;

                // Location Check (Matches if candidate's location is in job's locations array)
                const jobLocs = job.locations.map(l => l.toLowerCase());
                const meetsLocation = jobLocs.some(loc => cand.location.toLowerCase().includes(loc));

                return meetsExp && meetsSalary && meetsLocation;
            })
            .map(cand => {
                // 2. SCORING & RANKING (Requirement #5)
                const candSkills = cand.skills.map(s => s.toLowerCase());

                // Required Skills Match
                const matchedRequired = job.requiredSkills.filter(s => candSkills.includes(s.toLowerCase()));
                const requiredScore = matchedRequired.length / job.requiredSkills.length;

                // Preferred Skills Match
                const matchedPreferred = job.preferredSkills.filter(s => candSkills.includes(s.toLowerCase()));
                const preferredScore = job.preferredSkills.length > 0
                    ? matchedPreferred.length / job.preferredSkills.length
                    : 0;

                // Experience Score (Normalized: 1 if meets/exceeds, else 0)
                const expScore = cand.yearsOfExperience >= job.minExperience ? 1 : 0;

                // Calculate Weighted Total
                const finalScore =
                    (requiredScore * job.scoringWeights.requiredSkills) +
                    (preferredScore * job.scoringWeights.preferredSkills) +
                    (expScore * job.scoringWeights.experience);

                return {
                    ...cand,
                    finalScore,
                    matchedRequired,
                    missingRequired: job.requiredSkills.filter(s => !candSkills.includes(s.toLowerCase())),
                    matchedPreferred
                };
            })
            .sort((a, b) => b.finalScore - a.finalScore);
    }, [job, candidates, filters]);

    if (loading) return <div className="p-20 text-center font-bold text-blue-600 animate-pulse">Ranking Best Matches...</div>;
    if (!job) return <div className="p-20 text-center font-bold">Job ID not found in database.</div>;

    return (
        <div className="max-w-7xl mx-auto p-8 font-sans bg-gray-50 min-h-screen">
            <button onClick={() => router.push("/jobs")} className="mb-6 text-sm font-bold text-blue-600 hover:underline">
                ← Back to Jobs
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Filters */}
                <aside className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm sticky top-8">
                        <h2 className="text-sm font-black uppercase text-gray-400 tracking-widest mb-6 text-center">Recruiter Filters</h2>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-tighter">Min Experience: {filters.minExp} Years</label>
                                <input type="range" min="0" max="15" value={filters.minExp}
                                    onChange={(e) => setFilters({ ...filters, minExp: parseInt(e.target.value) })}
                                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-bold text-gray-500 mb-2 uppercase tracking-tighter">Max Budget: {filters.maxSalary} LPA</label>
                                <input type="range" min="5" max="100" value={filters.maxSalary}
                                    onChange={(e) => setFilters({ ...filters, maxSalary: parseInt(e.target.value) })}
                                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Candidate List */}
                <main className="lg:col-span-3">
                    <header className="mb-8">
                        <h1 className="text-3xl font-black text-gray-900 leading-tight">{job.title}</h1>
                        <p className="text-gray-500 mt-1 font-medium italic">Targeting: {job.locations.join(", ")}</p>
                    </header>

                    <div className="space-y-4">
                        {rankedResults.map((cand, idx) => (
                            <div key={cand._id} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm hover:border-blue-500 transition-all flex flex-col md:flex-row gap-6 relative">
                                {/* Score Indicator */}
                                <div className="flex flex-col items-center justify-center bg-blue-50 rounded-2xl p-4 min-w-[120px]">
                                    <span className="text-3xl font-black text-blue-600">{(cand.finalScore * 100).toFixed(0)}%</span>
                                    <span className="text-[10px] font-bold text-blue-400 uppercase">Match Score</span>
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-800">{cand.name}</h3>
                                            <p className="text-sm text-gray-500">{cand.yearsOfExperience} Years Exp • {cand.location}</p>
                                        </div>
                                        <div className="text-xs font-black text-gray-200 italic text-4xl leading-none">#{idx + 1}</div>
                                    </div>

                                    {/* Skill Comparison (Requirement #7) */}
                                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
                                        <div>
                                            <h4 className="text-[10px] font-black text-green-600 uppercase mb-2 tracking-wide">Matched Skills</h4>
                                            <div className="flex flex-wrap gap-1.5">
                                                {cand.matchedRequired.map(s => (
                                                    <span key={s} className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded border border-green-100 uppercase">✓ {s}</span>
                                                ))}
                                                {cand.matchedPreferred.map(s => (
                                                    <span key={s} className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-100 uppercase italic">Pref: {s}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-[10px] font-black text-red-400 uppercase mb-2 tracking-wide">Missing Key Skills</h4>
                                            <div className="flex flex-wrap gap-1.5">
                                                {cand.missingRequired.map(s => (
                                                    <span key={s} className="bg-red-50 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded border border-red-50 uppercase tracking-tighter opacity-70">{s}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
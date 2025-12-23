"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export const SKILL_DICTIONARY = [
    "react", "javascript", "typescript", "node.js", "express",
    "mongodb", "sql", "html", "css", "aws", "docker", "java", "spring boot"
];

export default function JobsPage() {
    const router = useRouter();
    const [jobs, setJobs] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeSkillTarget, setActiveSkillTarget] = useState("requiredSkills");

    const [form, setForm] = useState({
        title: "",
        description: "",
        requiredSkills: "",
        preferredSkills: "",
        minExperience: "",
        locations: "",
        maxSalary: "",
        scoringWeights: {
            requiredSkills: 0.5,
            preferredSkills: 0.2,
            experience: 0.2,
            semantic: 0.1,
        },
    });

    useEffect(() => {
        fetch("/api/db/jobs").then((res) => res.json()).then(setJobs);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith("weight.")) {
            const key = name.split(".")[1];
            setForm(prev => ({
                ...prev,
                scoringWeights: { ...prev.scoringWeights, [key]: Number(value) }
            }));
        } else {
            setForm(prev => ({ ...prev, [name]: value }));
        }
    };

    const addSkill = (skill) => {
        const field = activeSkillTarget;
        const current = form[field] ? form[field].split(",").map(s => s.trim()) : [];
        if (!current.includes(skill)) {
            const updated = [...current, skill].join(", ");
            setForm(prev => ({ ...prev, [field]: updated }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            ...form,
            requiredSkills: form.requiredSkills.split(",").filter(Boolean).map(s => s.trim()),
            preferredSkills: form.preferredSkills.split(",").filter(Boolean).map(s => s.trim()),
            minExperience: Number(form.minExperience),
            locations: form.locations.split(",").map(l => l.trim()),
            maxSalary: form.maxSalary ? Number(form.maxSalary) : undefined,
        };

        try {
            const res = await fetch("/api/db/jobs", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const saved = await res.json();
            console.log("Saved Job:", saved); // Check your browser console to see if _id exists

            if (saved && saved._id) {
                // Use window.location if router.push is acting up during dev
                // but router.push is preferred for SPA speed
                router.push(`/find/${saved._id}`);
            } else {
                alert("Job saved but ID not returned from database.");
            }
        } catch (error) {
            console.error("Failed to save job:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClass = "w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all";

    return (
        <div className="max-w-6xl mx-auto p-8 font-sans text-gray-800">
            <header className="mb-10">
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Create Job Opening</h1>
                <p className="text-slate-500 text-sm mt-1">Fill in the details to find the best matching candidates.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <section className="lg:col-span-2">
                    <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">

                        {/* Title & Description */}
                        <div className="grid gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Job Title</label>
                                <input className={inputClass} name="title" placeholder="e.g. Senior Backend Developer" onChange={handleChange} required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Description</label>
                                <textarea className={`${inputClass} h-24`} name="description" placeholder="Role responsibilities..." onChange={handleChange} required />
                            </div>
                        </div>

                        {/* Skills Section */}
                        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                            <div className="flex items-center justify-between mb-3">
                                <label className="text-xs font-bold uppercase text-slate-500">Skills Dictionary</label>
                                <div className="flex bg-white border rounded-md p-1 text-[10px] font-bold">
                                    <button
                                        type="button"
                                        onClick={() => setActiveSkillTarget("requiredSkills")}
                                        className={`px-2 py-1 rounded transition-colors ${activeSkillTarget === 'requiredSkills' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
                                    >REQUIRED</button>
                                    <button
                                        type="button"
                                        onClick={() => setActiveSkillTarget("preferredSkills")}
                                        className={`px-2 py-1 rounded transition-colors ${activeSkillTarget === 'preferredSkills' ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
                                    >PREFERRED</button>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mb-4">
                                {SKILL_DICTIONARY.map(skill => (
                                    <button key={skill} type="button" onClick={() => addSkill(skill)} className="px-2 py-1 bg-white hover:border-blue-400 border border-slate-200 text-xs rounded transition-all text-slate-700 shadow-sm">
                                        + {skill}
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 mb-1 italic uppercase">Required Skills</label>
                                    <input className={inputClass} name="requiredSkills" value={form.requiredSkills} onChange={handleChange} required />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 mb-1 italic uppercase">Preferred Skills</label>
                                    <input className={inputClass} name="preferredSkills" value={form.preferredSkills} onChange={handleChange} />
                                </div>
                            </div>
                        </div>

                        {/* Meta Data */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Experience</label>
                                <input className={inputClass} name="minExperience" type="number" placeholder="Years" onChange={handleChange} required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Locations</label>
                                <input className={inputClass} name="locations" placeholder="Remote, London" onChange={handleChange} required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Max Salary</label>
                                <input className={inputClass} name="maxSalary" type="number" placeholder="LPA" onChange={handleChange} />
                            </div>
                        </div>

                        {/* Weights */}
                        <div className="p-4 bg-slate-900 rounded-lg text-white">
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 text-center">AI Scoring Weights</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {Object.keys(form.scoringWeights).map((key) => (
                                    <div key={key}>
                                        <label className="text-[10px] font-bold block mb-1 capitalize text-slate-300">{key.replace(/([A-Z])/g, ' $1')}</label>
                                        <input
                                            type="number" step="0.1" name={`weight.${key}`}
                                            className="w-full p-1.5 bg-slate-800 border border-slate-700 rounded text-white text-sm outline-none focus:border-blue-500"
                                            value={form.scoringWeights[key]}
                                            onChange={handleChange}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`w-full text-white font-bold py-3 rounded-lg shadow-md transition-all ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {isSubmitting ? "Creating Job..." : "Save & Find Matches"}
                        </button>
                    </form>
                </section>

                {/* List Section */}
                <section>
                    <h2 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-4">Draft History</h2>
                    <div className="space-y-3 max-h-[700px] overflow-y-auto pr-2">
                        {jobs.map((job) => (
                            <div key={job._id} className="p-4 bg-white border border-slate-200 rounded-lg hover:border-blue-500 transition-all cursor-default group">
                                <div className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{job.title}</div>
                                <div className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-tight">
                                    {Array.isArray(job.locations) ? job.locations.join(" • ") : job.locations}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
// "use client";

// import { useEffect, useState } from "react";

// export const SKILL_DICTIONARY = [
//     "react", "javascript", "typescript", "node.js", "express",
//     "mongodb", "sql", "html", "css", "aws", "docker", "java", "spring boot"
// ];

// export default function JobsPage() {
//     const [jobs, setJobs] = useState([]);
//     const [activeSkillTarget, setActiveSkillTarget] = useState("requiredSkills"); // Toggle for dictionary
//     const [form, setForm] = useState({
//         title: "",
//         description: "",
//         requiredSkills: "",
//         preferredSkills: "",
//         minExperience: "",
//         locations: "",
//         maxSalary: "",
//         scoringWeights: {
//             requiredSkills: 0.5,
//             preferredSkills: 0.2,
//             experience: 0.2,
//             semantic: 0.1,
//         },
//     });

//     useEffect(() => {
//         fetch("/api/db/jobs").then((res) => res.json()).then(setJobs);
//     }, []);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         if (name.startsWith("weight.")) {
//             const key = name.split(".")[1];
//             setForm(prev => ({
//                 ...prev,
//                 scoringWeights: { ...prev.scoringWeights, [key]: Number(value) }
//             }));
//         } else {
//             setForm(prev => ({ ...prev, [name]: value }));
//         }
//     };

//     const addSkill = (skill) => {
//         const field = activeSkillTarget;
//         const current = form[field] ? form[field].split(",").map(s => s.trim()) : [];
//         if (!current.includes(skill)) {
//             const updated = [...current, skill].join(", ");
//             setForm(prev => ({ ...prev, [field]: updated }));
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         const payload = {
//             ...form,
//             requiredSkills: form.requiredSkills.split(",").filter(Boolean).map(s => s.trim()),
//             preferredSkills: form.preferredSkills.split(",").filter(Boolean).map(s => s.trim()),
//             minExperience: Number(form.minExperience),
//             locations: form.locations.split(",").map(l => l.trim()),
//             maxSalary: form.maxSalary ? Number(form.maxSalary) : undefined,
//         };

//         const res = await fetch("/api/db/jobs", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(payload),
//         });

//         const saved = await res.json();
//         setJobs(prev => [saved, ...prev]);
//     };

//     const inputClass = "w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all";

//     return (
//         <div className="max-w-6xl mx-auto p-8 font-sans text-gray-800">
//             <header className="mb-10">
//                 <h1 className="text-3xl font-extrabold tracking-tight">Recruiter Dashboard</h1>
//                 <p className="text-gray-500 text-sm mt-1">Configure job details and candidate scoring criteria.</p>
//             </header>

//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
//                 <section className="lg:col-span-2">
//                     <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">

//                         {/* Title & Description */}
//                         <div className="grid gap-4">
//                             <div>
//                                 <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Job Title</label>
//                                 <input className={inputClass} name="title" placeholder="e.g. Senior Backend Developer" onChange={handleChange} required />
//                             </div>
//                             <div>
//                                 <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Description</label>
//                                 <textarea className={`${inputClass} h-24`} name="description" placeholder="Role responsibilities..." onChange={handleChange} required />
//                             </div>
//                         </div>

//                         {/* Skills Section */}
//                         <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
//                             <div className="flex items-center justify-between mb-3">
//                                 <label className="text-xs font-bold uppercase text-gray-500">Skills Dictionary</label>
//                                 <div className="flex bg-white border rounded-md p-1 text-[10px] font-bold">
//                                     <button
//                                         type="button"
//                                         onClick={() => setActiveSkillTarget("requiredSkills")}
//                                         className={`px-2 py-1 rounded ${activeSkillTarget === 'requiredSkills' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}
//                                     >REQUIRED</button>
//                                     <button
//                                         type="button"
//                                         onClick={() => setActiveSkillTarget("preferredSkills")}
//                                         className={`px-2 py-1 rounded ${activeSkillTarget === 'preferredSkills' ? 'bg-blue-600 text-white' : 'text-gray-400'}`}
//                                     >PREFERRED</button>
//                                 </div>
//                             </div>
//                             <div className="flex flex-wrap gap-1.5 mb-4">
//                                 {SKILL_DICTIONARY.map(skill => (
//                                     <button key={skill} type="button" onClick={() => addSkill(skill)} className="px-2 py-1 bg-white hover:border-blue-400 border border-gray-200 text-xs rounded transition-all text-gray-700">
//                                         + {skill}
//                                     </button>
//                                 ))}
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                                 <div>
//                                     <label className="block text-[10px] font-bold text-gray-400 mb-1 italic">Required Skills</label>
//                                     <input className={inputClass} name="requiredSkills" value={form.requiredSkills} onChange={handleChange} required />
//                                 </div>
//                                 <div>
//                                     <label className="block text-[10px] font-bold text-gray-400 mb-1 italic">Preferred Skills</label>
//                                     <input className={inputClass} name="preferredSkills" value={form.preferredSkills} onChange={handleChange} />
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Meta Data */}
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div>
//                                 <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Experience</label>
//                                 <input className={inputClass} name="minExperience" type="number" placeholder="Years" onChange={handleChange} required />
//                             </div>
//                             <div>
//                                 <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Locations</label>
//                                 <input className={inputClass} name="locations" placeholder="Remote, London" onChange={handleChange} required />
//                             </div>
//                             <div>
//                                 <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Max Salary</label>
//                                 <input className={inputClass} name="maxSalary" type="number" placeholder="LPA" onChange={handleChange} />
//                             </div>
//                         </div>

//                         {/* Weights */}
//                         <div className="p-4 bg-slate-900 rounded-lg text-white">
//                             <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 text-center">AI Scoring Weights</h3>
//                             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                                 {Object.keys(form.scoringWeights).map((key) => (
//                                     <div key={key}>
//                                         <label className="text-[10px] font-bold block mb-1 capitalize text-slate-300">{key.replace(/([A-Z])/g, ' $1')}</label>
//                                         <input
//                                             type="number" step="0.1" name={`weight.${key}`}
//                                             className="w-full p-1.5 bg-slate-800 border border-slate-700 rounded text-white text-sm outline-none focus:border-blue-500"
//                                             value={form.scoringWeights[key]}
//                                             onChange={handleChange}
//                                         />
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>

//                         <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md transition-all">
//                             Save Job Listing
//                         </button>
//                     </form>
//                 </section>

//                 {/* List Section */}
//                 <section>
//                     <h2 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-4">Active Jobs</h2>
//                     <div className="space-y-3 max-h-[700px] overflow-y-auto pr-2">
//                         {jobs.map((job) => (
//                             <div key={job._id} className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-500 transition-all cursor-default group">
//                                 <div className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{job.title}</div>
//                                 <div className="text-[10px] text-gray-400 mt-1 uppercase font-bold tracking-tight">
//                                     {job.locations.join(" • ")}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </section>
//             </div>
//         </div>
//     );
// }
"use client";

import { useEffect, useState } from "react";

export const SKILL_DICTIONARY = [
    "react", "javascript", "typescript", "node.js", "express",
    "mongodb", "sql", "html", "css", "aws", "docker", "java", "spring boot"
];

export default function CandidatesPage() {
    const [candidates, setCandidates] = useState([]);
    const [form, setForm] = useState({
        name: "",
        skills: "",
        yearsOfExperience: "",
        location: "",
        salaryExpectation: "",
        resumeText: ""
    });

    // ---------------- Fetch candidates ----------------
    useEffect(() => {
        fetch("/api/db/candidates")
            .then(res => res.json())
            .then(setCandidates);
    }, []);

    // ---------------- Handle input ----------------
    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const addSkill = (skill) => {
        const current = form.skills ? form.skills.split(",").map(s => s.trim()) : [];
        if (!current.includes(skill)) {
            const updated = [...current, skill].join(", ");
            setForm(prev => ({ ...prev, skills: updated }));
        }
    };

    // ---------------- Submit ----------------
    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...form,
            skills: form.skills.split(",").filter(Boolean).map(s => s.trim()),
            yearsOfExperience: Number(form.yearsOfExperience),
            salaryExpectation: form.salaryExpectation ? Number(form.salaryExpectation) : undefined,
        };

        const res = await fetch("/api/db/candidates", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const saved = await res.json();
        setCandidates(prev => [saved, ...prev]);

        setForm({
            name: "", skills: "", yearsOfExperience: "",
            location: "", salaryExpectation: "", resumeText: ""
        });
    };

    const inputClass = "w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none transition-all";

    return (
        <div className="max-w-6xl mx-auto p-8 font-sans text-gray-800">
            <header className="mb-10">
                <h1 className="text-3xl font-extrabold tracking-tight">Talent Pool</h1>
                <p className="text-gray-500 text-sm mt-1">Register new candidates and index their resumes.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* FORM SECTION */}
                <section className="lg:col-span-2">
                    <form onSubmit={handleSubmit} className="space-y-5 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Full Name</label>
                                <input className={inputClass} name="name" value={form.name} placeholder="Shreevathsa" onChange={handleChange} required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Current Location</label>
                                <input className={inputClass} name="location" value={form.location} placeholder="Bengaluru" onChange={handleChange} required />
                            </div>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-2 text-center">Skill Selection</label>
                            <div className="flex flex-wrap gap-1.5 justify-center mb-4">
                                {SKILL_DICTIONARY.map(skill => (
                                    <button key={skill} type="button" onClick={() => addSkill(skill)} className="px-2 py-1 bg-white hover:border-blue-400 border border-gray-200 text-xs rounded transition-all">
                                        + {skill}
                                    </button>
                                ))}
                            </div>
                            <input className={inputClass} name="skills" value={form.skills} placeholder="Selected skills appear here..." onChange={handleChange} required />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Experience (Years)</label>
                                <input className={inputClass} type="number" name="yearsOfExperience" value={form.yearsOfExperience} onChange={handleChange} required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Salary Expectation (LPA)</label>
                                <input className={inputClass} type="number" name="salaryExpectation" value={form.salaryExpectation} onChange={handleChange} />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-1">Full Resume Text</label>
                            <textarea className={`${inputClass} h-40 font-mono text-sm`} name="resumeText" value={form.resumeText} placeholder="Paste resume content here for semantic matching..." onChange={handleChange} required />
                        </div>

                        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-md transition-all">
                            Add Candidate to Database
                        </button>
                    </form>
                </section>

                
            </div>
        </div>
    );
}
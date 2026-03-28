'use client';

import { useState } from 'react';

const REVIEW_TYPES = [
  'Annual Performance Review',
  'Mid-Year Review',
  'Probationary / 90-Day Review',
  '360-Degree Review',
  'Promotion Review',
  'Performance Improvement Plan (PIP) Review',
];

const COMPETENCIES = [
  'Technical Skills & Job Knowledge',
  'Communication Skills',
  'Teamwork & Collaboration',
  'Leadership & Initiative',
  'Problem Solving & Decision Making',
  'Adaptability & Flexibility',
  'Dependability & Accountability',
  'Innovation & Creativity',
  'Customer Focus',
  'Time Management & Prioritization',
];

export default function HRPerformanceReviewPage() {
  const [reviewType, setReviewType] = useState(REVIEW_TYPES[0]);
  const [employeeInfo, setEmployeeInfo] = useState('');
  const [goals, setGoals] = useState('');
  const [competencies, setCompetencies] = useState('');
  const [strengths, setStrengths] = useState('');
  const [improvements, setImprovements] = useState('');
  const [overallNotes, setOverallNotes] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!employeeInfo.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reviewType, employeeInfo, goals, competencies, strengths, improvements, overallNotes }),
      });
      const text = await res.text();
      setOutput(text);
    } catch {
      setOutput('Error generating performance review. Please try again.');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-purple-200 bg-clip-text text-transparent mb-2">
            👔 HR Performance Review Writer
          </h1>
          <p className="text-gray-400 text-lg">
            Generate professional performance reviews with ratings, feedback, and development plans.
          </p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">Review Type</label>
            <select
              value={reviewType}
              onChange={e => setReviewType(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-3 py-2.5 text-white focus:outline-none focus:border-purple-500 text-sm"
            >
              {REVIEW_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Employee Information <span className="text-red-400">*</span>
              <span className="text-gray-500 font-normal"> — Name, role, department, tenure, review period</span>
            </label>
            <textarea
              value={employeeInfo}
              onChange={e => setEmployeeInfo(e.target.value)}
              placeholder="e.g., Jane Doe, Senior Software Engineer, Engineering dept., 3 years tenure, Review period: Jan 2025 – Dec 2025..."
              rows={3}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Goals & Objectives
              <span className="text-gray-500 font-normal"> — What was set for this review period</span>
            </label>
            <textarea
              value={goals}
              onChange={e => setGoals(e.target.value)}
              placeholder="e.g., 1. Increase test coverage from 60% to 85% — Exceeded (achieved 88%). 2. Lead migration of payment module to new API — Met. 3. Mentor two junior developers — Exceeded (mentored three)..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Core Competency Notes
              <span className="text-gray-500 font-normal"> — Observations on key competencies</span>
            </label>
            <textarea
              value={competencies}
              onChange={e => setCompetencies(e.target.value)}
              placeholder="e.g., Technical Skills: Strong Python and system design. Communication: Excellent at presenting to stakeholders. Leadership: Took initiative on team technical decisions. Collaboration: Consistently helps teammates..."
              rows={4}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <label className="block text-sm font-semibold text-green-400 mb-2">
                Strengths & Accomplishments
              </label>
              <textarea
                value={strengths}
                onChange={e => setStrengths(e.target.value)}
                placeholder="e.g., Exceptional problem-solving under pressure. Delivered critical API integration 2 weeks ahead of schedule. Cross-trained team on CI/CD best practices..."
                rows={5}
                className="w-full bg-[#0a0a0f] border border-green-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-green-500 text-sm resize-y"
              />
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-5">
              <label className="block text-sm font-semibold text-red-400 mb-2">
                Areas for Improvement
              </label>
              <textarea
                value={improvements}
                onChange={e => setImprovements(e.target.value)}
                placeholder="e.g., Documentation habits could improve — some onboarding knowledge gaps. Sometimes takes on too much work without delegating. Estimated project timelines occasionally optimistic..."
                rows={5}
                className="w-full bg-[#0a0a0f] border border-red-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-red-500 text-sm resize-y"
              />
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <label className="block text-sm font-semibold text-purple-300 mb-2">
              Overall Context / Manager Notes
              <span className="text-gray-500 font-normal"> — Any additional context for the review</span>
            </label>
            <textarea
              value={overallNotes}
              onChange={e => setOverallNotes(e.target.value)}
              placeholder="e.g., Employee was promoted to senior level mid-year. Received company innovation award in Q3. Currently on track for tech lead role. No disciplinary issues..."
              rows={2}
              className="w-full bg-[#0a0a0f] border border-purple-500/30 rounded-lg px-4 py-2.5 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500 text-sm resize-y"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !employeeInfo.trim()}
            className="w-full py-4 rounded-xl font-bold text-lg bg-gradient-to-r from-purple-600 to-purple-400 hover:from-purple-500 hover:to-purple-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-lg shadow-purple-900/30"
          >
            {loading ? '🔄 Generating Performance Review...' : '👔 Generate Performance Review'}
          </button>
        </div>

        {output && (
          <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <h2 className="font-bold text-purple-300">📋 Generated Performance Review</h2>
              <button
                onClick={handleCopy}
                className="px-4 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm font-semibold transition-colors"
              >
                {copied ? '✅ Copied!' : '📋 Copy'}
              </button>
            </div>
            <div className="p-6">
              <pre className="whitespace-pre-wrap text-gray-200 leading-relaxed text-sm">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

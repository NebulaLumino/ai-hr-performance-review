import { createDeepSeek } from '@ai-sdk/deepseek';
import { generateText } from 'ai';

function getDeepSeekClient() {
  return createDeepSeek({ apiKey: process.env.DEEPSEEK_API_KEY ?? '' });
}

export async function POST(req: Request) {
  const { reviewType, employeeInfo, goals, competencies, strengths, improvements, overallNotes } = await req.json();

  const prompt = `You are an expert HR professional specializing in performance management and employee development. Generate a comprehensive, professional performance review.

**Review Type:** ${reviewType}
**Employee Information:** ${employeeInfo}
**Goals & Objectives:** ${goals}
**Core Competencies:** ${competencies}
**Strengths & Accomplishments:** ${strengths}
**Areas for Improvement:** ${improvements}
**Overall Notes / Context:** ${overallNotes}

**INSTRUCTIONS:**
Generate a complete, professionally written performance review with the following sections:

1. **Employee Summary** — Name, role, department, tenure, review period

2. **Overall Performance Rating** — Recommended rating (1-5 scale) with justification

3. **Goal Achievement** — Assessment of goals set for the review period:
   - Goals met, exceeded, or not met
   - Specific achievements and results
   - Quantifiable outcomes where possible

4. **Core Competency Evaluation:**
   For each relevant competency, provide a rating and written assessment:
   - Technical Skills / Job Knowledge
   - Communication Skills
   - Teamwork & Collaboration
   - Leadership & Initiative
   - Problem Solving & Decision Making
   - Adaptability & Flexibility
   - Dependability & Accountability

5. **Key Accomplishments** — Top 3-5 specific achievements during the review period

6. **Areas for Development** — Constructive feedback with specific examples and development suggestions

7. **Development Plan** — SMART goals for the next review period:
   - Specific development objectives
   - Action steps and resources needed
   - Timeline and milestones
   - Support from manager/company

8. **Compensation & Career Recommendations:**
   - Merit increase recommendation (if applicable)
   - Promotion readiness assessment
   - Career path considerations

9. **Manager's Overall Comments** — Summary narrative for the employee

Use professional HR language. Be constructive, fair, and specific. Avoid generic phrases. Ground feedback in specific examples.`;

  const client = getDeepSeekClient();
  const model = client('deepseek-chat');

  const { text } = await generateText({ model, prompt });

  return new Response(text, { status: 200, headers: { 'Content-Type': 'text/plain' } });
}

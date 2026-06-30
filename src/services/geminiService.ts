import { InterviewQuestion, QuestionAnalysis } from '../types/interview';
import { reportFromAnalyses } from '../utils/scoreCalculator';

const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

const clampScore = (value: number): number => Math.max(45, Math.min(96, Math.round(value)));

const getKeywordHits = (answer: string, keywords: string[]): number => {
  const lowerCaseAnswer = answer.toLowerCase();
  return keywords.filter((keyword) => lowerCaseAnswer.includes(keyword)).length;
};

const buildImprovedAnswer = (question: string, answer: string): string => {
  const trimmed = answer.trim();
  const conciseSummary =
    trimmed.length > 200 ? `${trimmed.slice(0, 197).trim()}...` : trimmed || 'my recent project work';

  return `For "${question}", I would answer with a clearer structure: start with the context, explain the action I took, and end with the result. In my case, ${conciseSummary}. I would then add one measurable outcome, mention the tools I used, and close by connecting the experience to the role I am applying for.`;
};

const buildLocalAnalysis = (
  question: InterviewQuestion,
  answer: string,
  index: number
): QuestionAnalysis => {
  const words = answer.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const hasNumbers = /\d/.test(answer);
  const actionHits = getKeywordHits(answer, ['built', 'implemented', 'designed', 'fixed', 'improved', 'led']);
  const structureHits = getKeywordHits(answer, ['first', 'then', 'because', 'result', 'finally', 'learned']);
  const technicalHits = getKeywordHits(answer, [
    'react',
    'react native',
    'api',
    'async',
    'database',
    'performance',
    'debug',
    'testing',
    'state',
    'component',
  ]);

  const confidence = clampScore(60 + Math.min(wordCount, 100) * 0.2 + actionHits * 3);
  const communication = clampScore(58 + Math.min(wordCount, 90) * 0.22 + structureHits * 3);
  const technicalKnowledge = clampScore(55 + technicalHits * 5 + (hasNumbers ? 3 : 0) + index * 2);
  const clarity = clampScore(62 + Math.min(wordCount, 80) * 0.2 - (wordCount > 160 ? 6 : 0));
  const structure = clampScore(57 + structureHits * 6 + (answer.includes('.') ? 4 : 0));

  const strengths = [
    communication >= 80 ? 'Communicates ideas in a straightforward way.' : 'Shows potential to explain ideas clearly.',
    technicalKnowledge >= 80
      ? 'Demonstrates relevant technical understanding.'
      : 'Touches on the core concept of the question.',
  ];

  const weaknesses = [
    hasNumbers ? 'Could still quantify impact more precisely.' : 'Needs stronger measurable outcomes.',
    structure >= 80 ? 'Could add one sharper closing statement.' : 'Needs a more structured start-to-finish flow.',
  ];

  const missingPoints = [
    technicalKnowledge >= 82 ? 'Could include one trade-off or edge case.' : 'Missing one concrete technical example.',
    'Could better connect the answer to business or team impact.',
  ];

  const suggestedImprovements = [
    'Use a short STAR-style structure with context, action, and outcome.',
    hasNumbers ? 'Add one user or product impact metric.' : 'Add one number to make the answer more credible.',
  ];

  return {
    questionId: question.id,
    question: question.prompt,
    answer,
    improvedAnswer: buildImprovedAnswer(question.prompt, answer),
    scores: {
      confidence,
      communication,
      technicalKnowledge,
      clarity,
      structure,
    },
    strengths,
    weaknesses,
    missingPoints,
    suggestedImprovements,
  };
};

const extractJson = (rawText: string): string => {
  const cleaned = rawText.trim();
  const fencedMatch = cleaned.match(/```json\s*([\s\S]*?)```/i);
  if (fencedMatch?.[1]) {
    return fencedMatch[1].trim();
  }

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return cleaned.slice(firstBrace, lastBrace + 1);
  }

  return cleaned;
};

const buildPrompt = (categoryName: string, questions: InterviewQuestion[], answers: string[]): string => `
You are a Senior Engineering Manager at a top technology company.

Evaluate this mock interview session for a ${categoryName} role.

Score each answer from 0 to 100 on:
1. Confidence
2. Communication
3. Technical Knowledge
4. Clarity
5. Structure

For each question, provide:
- strengths
- weaknesses
- missingPoints
- suggestedImprovements
- improvedAnswer

Return valid JSON only with this shape:
{
  "strengths": ["..."],
  "improvementAreas": ["..."],
  "analyses": [
    {
      "questionId": "string",
      "question": "string",
      "answer": "string",
      "improvedAnswer": "string",
      "scores": {
        "confidence": 0,
        "communication": 0,
        "technicalKnowledge": 0,
        "clarity": 0,
        "structure": 0
      },
      "strengths": ["..."],
      "weaknesses": ["..."],
      "missingPoints": ["..."],
      "suggestedImprovements": ["..."]
    }
  ]
}

Interview session:
${questions
  .map(
    (question, index) => `Question ${index + 1}: ${question.prompt}
Candidate answer: ${answers[index] || 'No answer provided.'}`
  )
  .join('\n\n')}
`;

const buildFallbackReport = (questions: InterviewQuestion[], answers: string[]) => {
  const analyses = questions.map((question, index) =>
    buildLocalAnalysis(question, answers[index] ?? '', index)
  );

  return reportFromAnalyses(
    analyses,
    [
      'Explains ideas with improving confidence.',
      'Shows a solid base for entry-level interview rounds.',
      'Maintains reasonable technical relevance across answers.',
    ],
    [
      'Add more project-specific examples.',
      'Quantify impact with numbers or outcomes.',
      'Use stronger structured storytelling.',
    ]
  );
};

export const analyzeInterviewSession = async (
  categoryName: string,
  questions: InterviewQuestion[],
  answers: string[]
) => {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    return buildFallbackReport(questions, answers);
  }

  try {
    const response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: buildPrompt(categoryName, questions, answers),
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`Gemini request failed with ${response.status}`);
    }

    const payload = await response.json();
    const rawText = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error('Gemini did not return text output');
    }

    const parsed = JSON.parse(extractJson(rawText)) as {
      strengths: string[];
      improvementAreas: string[];
      analyses: QuestionAnalysis[];
    };

    if (!Array.isArray(parsed.analyses) || parsed.analyses.length === 0) {
      throw new Error('Gemini returned an invalid analyses payload');
    }

    return reportFromAnalyses(
      parsed.analyses.map((analysis, index) => ({
        ...analysis,
        questionId: analysis.questionId || questions[index]?.id || `question-${index + 1}`,
        question: analysis.question || questions[index]?.prompt || 'Interview question',
        answer: analysis.answer || answers[index] || '',
        improvedAnswer: analysis.improvedAnswer || buildImprovedAnswer(questions[index]?.prompt ?? 'Interview question', answers[index] || ''),
      })),
      parsed.strengths?.length ? parsed.strengths : ['Strong effort across the mock interview session.'],
      parsed.improvementAreas?.length
        ? parsed.improvementAreas
        : ['Add more specific examples and measurable impact.']
    );
  } catch (error) {
    console.error('Falling back to local interview analysis', error);
    return buildFallbackReport(questions, answers);
  }
};

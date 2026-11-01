const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { ZodToJSONSchema, default: zodToJsonSchema } = require("zod-to-json-schema");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});

const interviewReportSchema = z.object({
    matchScore: z.number().describe("Match score between 0 to 100 based on the resume and job describe"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("Why this question is asked in the interview?"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions asked in the interview based on the resume and job describe"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral question can be asked in the interview"),
        intention: z.string().describe("Why this question is asked in the interview?"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions asked in the interview based on the resume and job describe"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("Skill name that needs to be improved upon"),
        severity: z.enum(["High", "Medium", "Low"]).describe("Severity of the skill gap"),
    })).describe("Skill gaps in the resume compared to the job describe"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("Day of the week"),
        focus: z.string().describe("The main focus of the day"),
        tasks: z.array(z.string()).describe("Tasks to be completed on this day"),
    })).describe("Preparation plan for the interview"),
    summary: z.string().describe("Summary of the interview report"),

})

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {

    const prompt = `You are an expert career coach and interview preparation assistant. Analyze the resume, self-description, and job description to generate a comprehensive interview report.

                    USER DATA:
                    Resume: ${resume}

                    Self Description: ${selfDescription}

                    Job Description: ${jobDescription}`

    const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: zodToJsonSchema(interviewReportSchema),
        }
    })

    console.log(JSON.parse(response.text));

}



module.exports = generateInterviewReport
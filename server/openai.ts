import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY environment variable must be set");
  }
  
  if (!openai) {
    openai = new OpenAI({ 
      apiKey: process.env.OPENAI_API_KEY 
    });
  }
  
  return openai;
}

export interface OptimizationSuggestion {
  section: string;
  originalText: string;
  suggestedText: string;
  reasoning: string;
  improvementType: 'grammar' | 'impact' | 'keywords' | 'structure' | 'clarity';
  confidenceScore: number;
}

export interface OptimizationRequest {
  section: 'summary' | 'experience' | 'skills' | 'education';
  content: string;
  jobTitle?: string;
  industry?: string;
  language: 'ar' | 'en';
}

export async function optimizeResumeSection(request: OptimizationRequest): Promise<OptimizationSuggestion[]> {
  const client = getOpenAIClient();
  const { section, content, jobTitle, industry, language } = request;
  
  const isArabic = language === 'ar';
  const systemPrompt = isArabic 
    ? `أنت خبير في كتابة السير الذاتية وتحسينها. مهمتك هي تحليل وتحسين المحتوى المقدم لجعله أكثر احترافية وجاذبية لأصحاب العمل. قدم اقتراحات محددة ومفيدة.`
    : `You are an expert resume writer and career advisor. Your task is to analyze and improve the provided content to make it more professional and attractive to employers. Provide specific and actionable suggestions.`;

  const userPrompt = isArabic
    ? `قم بتحليل وتحسين القسم التالي من السيرة الذاتية:

القسم: ${section}
المحتوى: "${content}"
${jobTitle ? `المسمى الوظيفي المستهدف: ${jobTitle}` : ''}
${industry ? `المجال: ${industry}` : ''}

قدم اقتراحات تحسين في شكل JSON بالتنسيق التالي:
{
  "suggestions": [
    {
      "section": "اسم القسم",
      "originalText": "النص الأصلي",
      "suggestedText": "النص المحسن",
      "reasoning": "سبب التحسين",
      "improvementType": "نوع التحسين (grammar/impact/keywords/structure/clarity)",
      "confidenceScore": "نقاط الثقة من 0 إلى 1"
    }
  ]
}`
    : `Analyze and improve the following resume section:

Section: ${section}
Content: "${content}"
${jobTitle ? `Target Job Title: ${jobTitle}` : ''}
${industry ? `Industry: ${industry}` : ''}

Provide improvement suggestions in JSON format:
{
  "suggestions": [
    {
      "section": "section name",
      "originalText": "original text",
      "suggestedText": "improved text",
      "reasoning": "reason for improvement",
      "improvementType": "improvement type (grammar/impact/keywords/structure/clarity)",
      "confidenceScore": "confidence score from 0 to 1"
    }
  ]
}`;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 1500
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    return result.suggestions || [];
  } catch (error) {
    console.error('OpenAI optimization error:', error);
    throw new Error(isArabic ? 'فشل في تحسين المحتوى' : 'Failed to optimize content');
  }
}

export async function generateJobMatchScore(cvContent: string, jobDescription: string, language: 'ar' | 'en' = 'ar'): Promise<{
  score: number;
  strengths: string[];
  gaps: string[];
  recommendations: string[];
}> {
  const client = getOpenAIClient();

  const isArabic = language === 'ar';
  const systemPrompt = isArabic
    ? `أنت خبير في تحليل السير الذاتية ومطابقتها مع الوظائف. قم بتحليل مدى توافق السيرة الذاتية مع الوصف الوظيفي وقدم نقاط القوة والفجوات والتوصيات.`
    : `You are an expert in resume analysis and job matching. Analyze how well the resume matches the job description and provide strengths, gaps, and recommendations.`;

  const userPrompt = isArabic
    ? `قم بتحليل مدى توافق السيرة الذاتية التالية مع الوصف الوظيفي:

السيرة الذاتية:
${cvContent}

الوصف الوظيفي:
${jobDescription}

قدم التحليل في شكل JSON:
{
  "score": "نقاط التوافق من 0 إلى 100",
  "strengths": ["نقاط القوة"],
  "gaps": ["الفجوات المطلوب سدها"],
  "recommendations": ["التوصيات للتحسين"]
}`
    : `Analyze how well the following resume matches the job description:

Resume:
${cvContent}

Job Description:
${jobDescription}

Provide analysis in JSON format:
{
  "score": "match score from 0 to 100",
  "strengths": ["strengths"],
  "gaps": ["gaps to address"],
  "recommendations": ["recommendations for improvement"]
}`;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
      max_tokens: 1000
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    return {
      score: result.score || 0,
      strengths: result.strengths || [],
      gaps: result.gaps || [],
      recommendations: result.recommendations || []
    };
  } catch (error) {
    console.error('Job match analysis error:', error);
    throw new Error(isArabic ? 'فشل في تحليل التوافق الوظيفي' : 'Failed to analyze job match');
  }
}

export async function generateKeywords(jobTitle: string, industry: string, language: 'ar' | 'en' = 'ar'): Promise<string[]> {
  const client = getOpenAIClient();

  const isArabic = language === 'ar';
  const prompt = isArabic
    ? `اقترح 15-20 كلمة مفتاحية مهمة ومطلوبة في السير الذاتية للمسمى الوظيفي "${jobTitle}" في مجال "${industry}". 
    
قدم الكلمات في شكل JSON:
{
  "keywords": ["كلمة1", "كلمة2", "كلمة3"]
}`
    : `Suggest 15-20 important and relevant keywords for resumes targeting "${jobTitle}" position in "${industry}" industry.
    
Provide keywords in JSON format:
{
  "keywords": ["keyword1", "keyword2", "keyword3"]
}`;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
      temperature: 0.5,
      max_tokens: 500
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    return result.keywords || [];
  } catch (error) {
    console.error('Keyword generation error:', error);
    throw new Error(isArabic ? 'فشل في توليد الكلمات المفتاحية' : 'Failed to generate keywords');
  }
}
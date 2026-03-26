import { Chapter, QuizQuestion, Flashcard, UserPreferences, StudyGuide, Language, ChapterGuide } from "../types";

const API_BASE_URL = "https://bananaboom-api-242273127238.asia-east1.run.app";

const handleApiResponse = async (response: Response) => {
    if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
    }
    const result = await response.json();
    if (!result.success) {
        throw new Error(result.msg || "API request failed");
    }
    return result.data;
};

// 1. Generate Learning Plan (Chapters) - Personalized
export const generateLearningPlan = async (bookTitle: string, content: string = "", preferences: UserPreferences, language: Language): Promise<Chapter[]> => {
    const response = await fetch(`${API_BASE_URL}/api/reading/learning-plan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookTitle, content, preferences, language })
    });
    return handleApiResponse(response);
};

// 1.5 Generate Study Guide (Themes, Characters, Summary)
export const generateStudyGuide = async (bookTitle: string, content: string = "", language: Language): Promise<StudyGuide> => {
    const response = await fetch(`${API_BASE_URL}/api/reading/study-guide`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookTitle, content, language })
    });
    return handleApiResponse(response);
};

// 1.8 Generate Chapter Guide (The "Lead-in" Reading)
export const generateChapterGuide = async (bookTitle: string, chapterTitle: string, preferences: UserPreferences, language: Language): Promise<ChapterGuide> => {
    const response = await fetch(`${API_BASE_URL}/api/reading/chapter-guide`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookTitle, chapterTitle, preferences, language })
    });
    return handleApiResponse(response);
};

// 2. Generate Quiz
export const generateQuiz = async (bookTitle: string, chapterTitle: string, language: Language): Promise<QuizQuestion[]> => {
    const response = await fetch(`${API_BASE_URL}/api/reading/quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookTitle, chapterTitle, language })
    });
    return handleApiResponse(response);
};

// 3. Generate Flashcards
export const generateFlashcards = async (bookTitle: string, chapterTitle: string, language: Language): Promise<Flashcard[]> => {
    const response = await fetch(`${API_BASE_URL}/api/reading/flashcards`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookTitle, chapterTitle, language })
    });
    return handleApiResponse(response);
};

// 4. Roleplay Context Setup
// Note: This is no longer strictly needed if backend handles system instructions, 
// but kept for backward compatibility if needed by other components.
export const getRoleplaySystemInstruction = (bookTitle: string, chapterTitle: string, language: Language): string => {
  const langText = language === 'zh' ? "Speak in Simplified Chinese." : "Speak in English.";
  return `You are an immersive roleplay character from the book "${bookTitle}", specifically relevant to the chapter "${chapterTitle}". 
  First, introduce yourself briefly and set the scene. Then engage the user in a deep discussion about the events. 
  Encourage the user to think critically.
  ${langText}
  Do not break character.`;
};

export const chatWithCharacter = async (bookTitle: string, chapterTitle: string, language: Language, history: any[], message: string) => {
    const response = await fetch(`${API_BASE_URL}/api/reading/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookTitle, chapterTitle, language, history, message })
    });
    const result = await response.json();
    if (!result.success) {
        throw new Error(result.msg || "Chat failed");
    }
    return result.text;
};

// 5. Generate Summary (Simple fallback)
export const generateSummary = async (bookTitle: string, chapterTitle: string, language: Language): Promise<string> => {
    const response = await fetch(`${API_BASE_URL}/api/reading/summary`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookTitle, chapterTitle, language })
    });
    const result = await response.json();
    if (!result.success) {
        throw new Error(result.msg || "Failed to generate summary");
    }
    return result.text;
};
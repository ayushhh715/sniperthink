const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

/**
 * Extract text from a file (PDF or TXT)
 */
const extractText = async (filePath, mimeType) => {
  const absolutePath = path.resolve(filePath);

  if (!fs.existsSync(absolutePath)) {
    throw new Error(`File not found: ${absolutePath}`);
  }

  if (mimeType === 'application/pdf') {
    const dataBuffer = fs.readFileSync(absolutePath);
    const pdfData = await pdfParse(dataBuffer);
    return pdfData.text;
  }

  if (mimeType === 'text/plain') {
    return fs.readFileSync(absolutePath, 'utf-8');
  }

  throw new Error(`Unsupported file type: ${mimeType}`);
};

/**
 * Count words in text
 */
const countWords = (text) => {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
};

/**
 * Count paragraphs in text
 */
const countParagraphs = (text) => {
  return text
    .split(/\n\s*\n/)
    .filter((para) => para.trim().length > 0).length;
};

/**
 * Extract top keywords from text
 * Filters out common stop words, returns top N keywords
 */
const extractKeywords = (text, topN = 10) => {
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'is', 'was', 'are', 'were', 'be', 'been',
    'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
    'could', 'should', 'may', 'might', 'shall', 'can', 'need', 'must',
    'it', 'its', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she',
    'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his',
    'our', 'their', 'what', 'which', 'who', 'whom', 'if', 'then', 'else',
    'when', 'up', 'out', 'not', 'no', 'so', 'as', 'about', 'into', 'than',
    'just', 'also', 'more', 'very', 'too', 'only', 'all', 'each', 'every',
    'both', 'few', 'some', 'any', 'most', 'other', 'such', 'over', 'after',
    'before', 'between', 'under', 'again', 'further', 'there', 'here',
    'how', 'where', 'why', 'while', 'during', 'through', 'above', 'below',
  ]);

  const words = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((word) => word.length > 2 && !stopWords.has(word));

  const frequency = {};
  words.forEach((word) => {
    frequency[word] = (frequency[word] || 0) + 1;
  });

  return Object.entries(frequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN)
    .map(([word]) => word);
};

/**
 * Process a file and return structured results
 */
const processFile = async (filePath, mimeType, onProgress) => {
  // Step 1: Extract text (0% -> 30%)
  if (onProgress) await onProgress(10);
  const text = await extractText(filePath, mimeType);
  if (onProgress) await onProgress(30);

  // Step 2: Count words (30% -> 50%)
  const wordCount = countWords(text);
  if (onProgress) await onProgress(50);

  // Step 3: Count paragraphs (50% -> 70%)
  const paragraphCount = countParagraphs(text);
  if (onProgress) await onProgress(70);

  // Step 4: Extract keywords (70% -> 90%)
  const topKeywords = extractKeywords(text);
  if (onProgress) await onProgress(90);

  return {
    wordCount,
    paragraphCount,
    topKeywords,
  };
};

module.exports = {
  extractText,
  countWords,
  countParagraphs,
  extractKeywords,
  processFile,
};

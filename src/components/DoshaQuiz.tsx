import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, X, Leaf } from 'lucide-react';
import { doshaQuestions } from '../data/questions';
import { DoshaResult } from '../types';

interface DoshaQuizProps {
  onComplete: (result: DoshaResult) => void;
}

export default function DoshaQuiz({ onComplete }: DoshaQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(doshaQuestions.length).fill(-1));

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
    
    // Auto-advance to next question after a short delay
    if (currentQuestion < doshaQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(currentQuestion + 1);
      }, 500);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < doshaQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResult = () => {
    const scores = { vata: 0, pitta: 0, kapha: 0 };
    
    answers.forEach((answerIndex, questionIndex) => {
      if (answerIndex !== -1) {
        const question = doshaQuestions[questionIndex];
        const selectedAnswer = question.answers[answerIndex];
        scores[selectedAnswer.dosha] += selectedAnswer.score;
      }
    });

    const dominant = Object.entries(scores).reduce((a, b) => 
      scores[a[0] as keyof typeof scores] > scores[b[0] as keyof typeof scores] ? a : b
    )[0] as keyof typeof scores;

    onComplete({
      dominantDosha: dominant,
      doshaScores: scores,
      completedQuestionnaire: true
    });
  };

  const progress = ((currentQuestion + 1) / doshaQuestions.length) * 100;
  const isAnswered = answers[currentQuestion] !== -1;
  const allAnswered = answers.every(answer => answer !== -1);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 z-50 overflow-y-auto">
      <div className="min-h-screen pb-24">
        <div className="container mx-auto px-6 py-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-4 shadow-md border border-gray-100">
                <Leaf className="w-6 h-6 text-indigo-500" />
              </div>
              <h1 className="text-3xl font-light text-gray-800">Dosha Assessment</h1>
            </div>
            <p className="text-indigo-600 text-lg font-medium">Question {currentQuestion + 1} of {doshaQuestions.length}</p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12 max-w-2xl mx-auto">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-indigo-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="max-w-3xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-8">
              <h2 className="text-2xl md:text-3xl font-light text-gray-800 mb-8 leading-relaxed">
                {doshaQuestions[currentQuestion].question}
              </h2>

              <div className="space-y-3">
                {doshaQuestions[currentQuestion].answers.map((answer, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${
                      answers[currentQuestion] === index
                        ? 'bg-indigo-50 border-indigo-200 shadow-sm'
                        : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-gray-800 text-lg leading-relaxed pr-4">
                        {answer.text}
                      </span>
                      {answers[currentQuestion] === index && (
                        <CheckCircle className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between items-center">
              <button
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                  currentQuestion === 0
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
                }`}
              >
                <ArrowLeft className="w-4 h-4" />
                Previous
              </button>

              {currentQuestion === doshaQuestions.length - 1 ? (
                <button
                  onClick={calculateResult}
                  disabled={!allAnswered}
                  className={`flex items-center gap-2 px-8 py-4 rounded-full font-medium transition-all duration-300 ${
                    allAnswered
                      ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Complete Assessment
                  <CheckCircle className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  disabled={!isAnswered}
                  className={`flex items-center gap-2 px-6 py-4 rounded-full font-medium transition-all duration-300 ${
                    isAnswered
                      ? 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Next
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
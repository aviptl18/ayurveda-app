import React from 'react';
import { Brain, Play, BookOpen, Clock, Target, CheckCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface AssessmentProps {
  onStartQuiz: () => void;
  userProfile: UserProfile;
}

export default function Assessment({ onStartQuiz, userProfile }: AssessmentProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pb-24">
      {/* Header */}
      <div className="px-6 pt-16 pb-12">
        <div className="text-center max-w-4xl mx-auto">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg border border-gray-100">
            <Brain className="w-10 h-10 text-indigo-500" />
          </div>
          <h1 className="text-4xl font-light text-gray-800 mb-4">Dosha Assessment</h1>
          <p className="text-xl text-gray-600 leading-relaxed">Discover your unique Ayurvedic constitution</p>
        </div>
      </div>

      <div className="px-6 space-y-8 max-w-4xl mx-auto">
        {/* Assessment Info */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-light text-gray-800 mb-4">About This Assessment</h2>
            <p className="text-gray-600 leading-relaxed">
              Our comprehensive dosha assessment will help you understand your unique Ayurvedic constitution through carefully crafted questions about your physical, mental, and emotional characteristics.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-gray-50 rounded-2xl">
              <BookOpen className="w-10 h-10 mx-auto mb-4 text-indigo-500" />
              <h3 className="text-lg font-medium text-gray-800 mb-2">10 Questions</h3>
              <p className="text-gray-600 text-sm">Comprehensive assessment covering all aspects</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-2xl">
              <Clock className="w-10 h-10 mx-auto mb-4 text-indigo-500" />
              <h3 className="text-lg font-medium text-gray-800 mb-2">5 Minutes</h3>
              <p className="text-gray-600 text-sm">Quick and easy to complete</p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 rounded-2xl">
              <Target className="w-10 h-10 mx-auto mb-4 text-indigo-500" />
              <h3 className="text-lg font-medium text-gray-800 mb-2">Personalized</h3>
              <p className="text-gray-600 text-sm">Tailored recommendations for you</p>
            </div>
          </div>

          {/* Start Button */}
          <div className="text-center">
            <button
              onClick={onStartQuiz}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-12 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="flex items-center">
                <Play className="w-5 h-5 mr-3" />
                {userProfile.completedQuestionnaire ? 'Retake Assessment' : 'Begin Assessment'}
              </div>
            </button>
          </div>
        </div>

        {/* Previous Results */}
        {userProfile.completedQuestionnaire && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-xl font-medium text-gray-800 mb-4 flex items-center">
              <CheckCircle className="w-6 h-6 mr-3 text-green-500" />
              Your Previous Results
            </h3>
            <div className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">Dominant Dosha: {userProfile.dominantDosha?.toUpperCase()}</p>
                  <p className="text-gray-600 text-sm">
                    Last assessed: {userProfile.lastAssessmentDate ? new Date(userProfile.lastAssessmentDate).toLocaleDateString() : 'Recently'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-semibold text-gray-800">{userProfile.assessmentsCompleted}</p>
                  <p className="text-gray-600 text-sm">Assessments</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* What to Expect */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-xl font-medium text-gray-800 mb-6">What to Expect</h3>
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <span className="text-indigo-600 font-medium text-sm">1</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Answer Questions</h4>
                <p className="text-gray-600">Respond to questions about your physical characteristics, preferences, and tendencies</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <span className="text-indigo-600 font-medium text-sm">2</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Get Your Results</h4>
                <p className="text-gray-600">Discover your dominant dosha and understand your unique constitution</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                <span className="text-indigo-600 font-medium text-sm">3</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-800 mb-1">Personalized Recommendations</h4>
                <p className="text-gray-600">Receive tailored lifestyle and wellness suggestions based on your dosha</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
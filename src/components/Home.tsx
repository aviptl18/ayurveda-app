import React from 'react';
import { Sparkles, Play, Sun, Wind, Flame, Leaf, Star, Heart, ArrowRight } from 'lucide-react';
import { UserProfile } from '../types';

interface HomeProps {
  onStartAssessment: () => void;
  userProfile: UserProfile;
}

export default function Home({ onStartAssessment, userProfile }: HomeProps) {
  const getDoshaIcon = (dosha: string) => {
    switch (dosha) {
      case 'vata': return <Wind className="w-8 h-8 text-blue-500" />;
      case 'pitta': return <Flame className="w-8 h-8 text-red-500" />;
      case 'kapha': return <Leaf className="w-8 h-8 text-green-500" />;
      default: return <Sparkles className="w-8 h-8 text-indigo-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pb-24">
      {/* Hero Section */}
      <div className="px-6 pt-16 pb-12">
        <div className="text-center max-w-4xl mx-auto">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg border border-gray-100">
            <Sparkles className="w-12 h-12 text-indigo-500" />
          </div>
          <h1 className="text-5xl md:text-6xl font-light text-gray-800 mb-6 tracking-tight">
            Ayurveda
            <span className="block text-4xl md:text-5xl text-indigo-500 font-normal mt-2">Wisdom</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto font-light">
            Discover your unique constitution through ancient wisdom and modern understanding
          </p>
          
          <button
            onClick={onStartAssessment}
            className="group bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <div className="flex items-center">
              <Play className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
              {userProfile.completedQuestionnaire ? 'Retake Assessment' : 'Begin Your Journey'}
            </div>
          </button>
        </div>
      </div>

      <div className="px-6 space-y-8 max-w-6xl mx-auto">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
            <Star className="w-8 h-8 mx-auto mb-3 text-yellow-500" />
            <div className="text-2xl font-semibold text-gray-800 mb-1">{userProfile.assessmentsCompleted}</div>
            <div className="text-sm text-gray-500">Assessments</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
            <Sun className="w-8 h-8 mx-auto mb-3 text-orange-500" />
            <div className="text-2xl font-semibold text-gray-800 mb-1">
              {userProfile.joinedDate ? Math.floor((Date.now() - new Date(userProfile.joinedDate).getTime()) / (1000 * 60 * 60 * 24)) : 0}
            </div>
            <div className="text-sm text-gray-500">Days</div>
          </div>

          {userProfile.dominantDosha && (
            <>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                {getDoshaIcon(userProfile.dominantDosha)}
                <div className="text-lg font-semibold text-gray-800 mb-1 mt-3 capitalize">{userProfile.dominantDosha}</div>
                <div className="text-sm text-gray-500">Dominant</div>
              </div>
              
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow">
                <Heart className="w-8 h-8 mx-auto mb-3 text-pink-500" />
                <div className="text-2xl font-semibold text-gray-800 mb-1">100%</div>
                <div className="text-sm text-gray-500">Complete</div>
              </div>
            </>
          )}
        </div>

        {/* Welcome Card */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          <div className="text-center">
            <h2 className="text-3xl font-light text-gray-800 mb-4">
              Welcome, {userProfile.name || 'Seeker'}
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {userProfile.completedQuestionnaire 
                ? `Your journey continues with ${userProfile.dominantDosha?.toUpperCase()} as your guide`
                : 'Begin your path to understanding your unique Ayurvedic constitution'
              }
            </p>
            <button
              onClick={onStartAssessment}
              className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-full font-medium transition-colors duration-200"
            >
              <div className="flex items-center">
                <ArrowRight className="w-4 h-4 mr-2" />
                {userProfile.completedQuestionnaire ? 'Explore Further' : 'Start Assessment'}
              </div>
            </button>
          </div>
        </div>

        {/* Dosha Cards */}
        <div className="space-y-4">
          <h3 className="text-2xl font-light text-gray-800 text-center mb-8">The Three Doshas</h3>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mr-4">
                <Wind className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-800">Vata</h3>
                <p className="text-gray-500">Energy of Movement</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Governs breathing, circulation, and nervous system. Associated with creativity and quick thinking.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mr-4">
                <Flame className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-800">Pitta</h3>
                <p className="text-gray-500">Energy of Transformation</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Governs digestion, metabolism, and body temperature. Associated with intelligence and focus.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mr-4">
                <Leaf className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-800">Kapha</h3>
                <p className="text-gray-500">Energy of Structure</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Governs immunity, growth, and stability. Associated with calmness and endurance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
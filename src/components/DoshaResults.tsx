import React from 'react';
import { Wind, Flame, Leaf, Star, CheckCircle, ArrowRight, Sparkles, Award } from 'lucide-react';
import { UserProfile } from '../types';
import { doshaInfo } from '../data/doshas';

interface DoshaResultsProps {
  userProfile: UserProfile;
  onGoToProfile: () => void;
}

export default function DoshaResults({ userProfile, onGoToProfile }: DoshaResultsProps) {
  const getDoshaIcon = (dosha: string) => {
    switch (dosha) {
      case 'vata': return <Wind className="w-10 h-10 text-blue-500" />;
      case 'pitta': return <Flame className="w-10 h-10 text-red-500" />;
      case 'kapha': return <Leaf className="w-10 h-10 text-green-500" />;
      default: return <Sparkles className="w-10 h-10 text-indigo-500" />;
    }
  };

  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case 'vata': return 'text-blue-500';
      case 'pitta': return 'text-red-500';
      case 'kapha': return 'text-green-500';
      default: return 'text-indigo-500';
    }
  };

  const getDoshaBg = (dosha: string) => {
    switch (dosha) {
      case 'vata': return 'bg-blue-50 border-blue-200';
      case 'pitta': return 'bg-red-50 border-red-200';
      case 'kapha': return 'bg-green-50 border-green-200';
      default: return 'bg-indigo-50 border-indigo-200';
    }
  };

  if (!userProfile.dominantDosha) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex items-center justify-center pb-24">
        <div className="text-center">
          <p className="text-xl text-gray-600">No dosha results available. Please take the assessment first.</p>
        </div>
      </div>
    );
  }

  const dominantDosha = userProfile.dominantDosha;
  const doshaData = doshaInfo[dominantDosha];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pb-24">
      {/* Celebration Header */}
      <div className="px-6 pt-16 pb-12">
        <div className="text-center max-w-4xl mx-auto">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg border border-gray-100">
            {getDoshaIcon(dominantDosha)}
          </div>
          <h1 className="text-4xl font-light text-gray-800 mb-4">Congratulations!</h1>
          <h2 className="text-2xl text-gray-600 mb-4">Your Dominant Dosha is</h2>
          <h3 className={`text-6xl font-light mb-6 capitalize ${getDoshaColor(dominantDosha)}`}>
            {dominantDosha}
          </h3>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {doshaData?.description}
          </p>
        </div>
      </div>

      <div className="px-6 space-y-8 max-w-4xl mx-auto">
        {/* Dosha Balance Chart */}
        {userProfile.doshaScores && (
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-light text-gray-800 text-center mb-8">
              Your Dosha Balance
            </h3>
            <div className="space-y-6">
              {Object.entries(userProfile.doshaScores).map(([dosha, score]) => {
                const total = Object.values(userProfile.doshaScores!).reduce((a, b) => a + b, 0);
                const percentage = Math.round((score / total) * 100);
                const isDominant = dosha === dominantDosha;
                
                return (
                  <div key={dosha} className={`p-6 rounded-2xl border ${isDominant ? getDoshaBg(dosha) : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        {getDoshaIcon(dosha)}
                        <div className="ml-4">
                          <h4 className={`text-xl font-medium capitalize ${isDominant ? getDoshaColor(dosha) : 'text-gray-800'}`}>
                            {dosha}
                            {isDominant && <span className="ml-2 text-yellow-500">★</span>}
                          </h4>
                          <p className="text-gray-600">
                            {percentage}% of your constitution
                          </p>
                        </div>
                      </div>
                      {isDominant && <Award className="w-6 h-6 text-yellow-500" />}
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className={`${isDominant ? getDoshaColor(dosha).replace('text-', 'bg-') : 'bg-gray-400'} h-3 rounded-full transition-all duration-1000 ease-out`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Characteristics */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-light text-gray-800 mb-6 flex items-center">
            <Star className="w-6 h-6 mr-3 text-indigo-500" />
            Your Key Characteristics
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {doshaData?.characteristics.map((trait, index) => (
              <div key={index} className="flex items-center p-4 bg-gray-50 rounded-xl">
                <div className="w-2 h-2 bg-indigo-500 rounded-full mr-4"></div>
                <span className="text-gray-800">{trait}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-light text-gray-800 mb-6 flex items-center">
            <Sparkles className="w-6 h-6 mr-3 text-indigo-500" />
            Personalized Recommendations
          </h3>
          <div className="space-y-4">
            {doshaData?.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start p-4 bg-gray-50 rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-500 mr-4 mt-0.5 flex-shrink-0" />
                <span className="text-gray-800 leading-relaxed">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-2 gap-6">
          <button
            onClick={onGoToProfile}
            className="bg-indigo-500 hover:bg-indigo-600 text-white p-6 rounded-2xl font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          >
            <div className="flex items-center justify-center">
              <ArrowRight className="w-5 h-5 mr-3" />
              View Full Profile
            </div>
          </button>
          
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <CheckCircle className="w-10 h-10 mx-auto mb-4 text-green-500" />
            <h4 className="text-xl font-medium text-gray-800 mb-2">Assessment Complete!</h4>
            <p className="text-gray-600">Your results have been saved to your profile</p>
          </div>
        </div>
      </div>
    </div>
  );
}
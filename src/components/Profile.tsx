import React, { useState } from 'react';
import { User, CreditCard as Edit3, Leaf, Wind, Flame, Calendar, Award, Target } from 'lucide-react';
import { UserProfile } from '../types';
import { doshaInfo } from '../data/doshas';

interface ProfileProps {
  userProfile: UserProfile;
  onUpdateProfile: (profile: Partial<UserProfile>) => void;
  onStartQuiz: () => void;
}

const Profile: React.FC<ProfileProps> = ({ userProfile, onUpdateProfile, onStartQuiz }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: userProfile.name || '',
    age: userProfile.age || '',
    email: userProfile.email || ''
  });

  const handleSave = () => {
    onUpdateProfile({
      name: editForm.name,
      age: editForm.age ? parseInt(editForm.age.toString()) : undefined,
      email: editForm.email
    });
    setIsEditing(false);
  };

  const getDoshaIcon = (dosha: string) => {
    switch (dosha) {
      case 'vata': return <Wind className="w-5 h-5 text-blue-500" />;
      case 'pitta': return <Flame className="w-5 h-5 text-red-500" />;
      case 'kapha': return <Leaf className="w-5 h-5 text-green-500" />;
      default: return <Leaf className="w-5 h-5 text-indigo-500" />;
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pb-24">
      {/* Header */}
      <div className="px-6 pt-16 pb-12">
        <div className="text-center max-w-4xl mx-auto">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg border border-gray-100">
            <User className="w-10 h-10 text-indigo-500" />
          </div>
          <h1 className="text-4xl font-light text-gray-800 mb-4">Your Profile</h1>
          <p className="text-xl text-gray-600">Manage your Ayurvedic journey</p>
        </div>
      </div>
      
      <div className="px-6 space-y-8 max-w-4xl mx-auto">
        {/* Profile Info */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
          {isEditing ? (
            <div className="space-y-6">
              <h3 className="text-2xl font-light text-gray-800 mb-6 flex items-center">
                <Edit3 size={24} className="mr-3 text-indigo-500" />
                Edit Profile
              </h3>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300"
                  placeholder="Enter your name"
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                  <input
                    type="number"
                    value={editForm.age}
                    onChange={(e) => setEditForm({...editForm, age: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300"
                    placeholder="Age"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300"
                    placeholder="Email"
                  />
                </div>
              </div>
              <div className="flex space-x-4 pt-6">
                <button
                  onClick={handleSave}
                  className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-medium hover:bg-gray-200 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mr-6">
                    <User size={32} className="text-indigo-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-light text-gray-800">
                      {userProfile.name || 'Ayurveda Seeker'}
                    </h3>
                    <div className="flex items-center space-x-4 text-gray-600 mt-1">
                      {userProfile.age && <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" />{userProfile.age} years</span>}
                      {userProfile.email && <span className="text-sm">{userProfile.email}</span>}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-3 text-gray-400 hover:text-indigo-500 transition-colors duration-300 bg-gray-50 rounded-xl hover:bg-indigo-50"
                >
                  <Edit3 size={20} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dosha Results */}
        {userProfile.dominantDosha && (
          <div className={`rounded-2xl p-8 border ${getDoshaBg(userProfile.dominantDosha)}`}>
            <div className="flex items-center mb-6">
              {getDoshaIcon(userProfile.dominantDosha)}
              <h3 className={`text-2xl font-light ml-4 ${getDoshaColor(userProfile.dominantDosha)}`}>
                Your Dominant Dosha: {userProfile.dominantDosha.charAt(0).toUpperCase() + userProfile.dominantDosha.slice(1)}
              </h3>
            </div>
            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
              {doshaInfo[userProfile.dominantDosha]?.description}
            </p>
            
            {/* Dosha Balance Chart */}
            {userProfile.doshaScores && (
              <div className="bg-white/70 rounded-xl p-6">
                <h4 className="text-lg font-medium text-gray-800 mb-4">Your Dosha Balance</h4>
                <div className="space-y-3">
                  {Object.entries(userProfile.doshaScores).map(([dosha, score]) => {
                    const total = Object.values(userProfile.doshaScores!).reduce((a, b) => a + b, 0);
                    const percentage = Math.round((score / total) * 100);
                    return (
                      <div key={dosha} className="flex items-center">
                        <div className="w-16 text-sm font-medium capitalize text-gray-700">{dosha}</div>
                        <div className="flex-1 bg-gray-200 rounded-full h-2 mx-3">
                          <div 
                            className={`${getDoshaColor(dosha).replace('text-', 'bg-')} h-2 rounded-full transition-all duration-1000 ease-out`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <div className="w-12 text-sm font-medium text-gray-700">{percentage}%</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <Award className="w-10 h-10 text-indigo-500 mx-auto mb-4" />
            <div className="text-2xl font-semibold text-gray-800 mb-2">{userProfile.assessmentsCompleted}</div>
            <div className="text-gray-600">Assessments Completed</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
            <Calendar className="w-10 h-10 text-indigo-500 mx-auto mb-4" />
            <div className="text-2xl font-semibold text-gray-800 mb-2">
              {userProfile.joinedDate ? Math.floor((Date.now() - new Date(userProfile.joinedDate).getTime()) / (1000 * 60 * 60 * 24)) : 0}
            </div>
            <div className="text-gray-600">Days with Us</div>
          </div>
        </div>

        {/* Assessment Action */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="text-center">
            <Target size={40} className="mx-auto mb-6 text-indigo-500" />
            <h3 className="text-2xl font-light text-gray-800 mb-4">Dosha Assessment</h3>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              {userProfile.completedQuestionnaire 
                ? 'Ready to reassess your dosha? Your constitution may change over time.'
                : 'Discover your unique Ayurvedic constitution through our comprehensive assessment.'
              }
            </p>
            <button
              onClick={onStartQuiz}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-full font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              {userProfile.completedQuestionnaire ? 'Retake Assessment' : 'Take Assessment'}
            </button>
          </div>
        </div>

        {/* Dosha Characteristics */}
        {userProfile.dominantDosha && doshaInfo[userProfile.dominantDosha] && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-2xl font-light text-gray-800 mb-6 flex items-center">
              {getDoshaIcon(userProfile.dominantDosha)}
              <span className="ml-3">Your {userProfile.dominantDosha.charAt(0).toUpperCase() + userProfile.dominantDosha.slice(1)} Characteristics</span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-medium text-gray-800 mb-4">Key Traits</h4>
                <ul className="space-y-2">
                  {doshaInfo[userProfile.dominantDosha].characteristics.map((trait, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-medium text-gray-800 mb-4">Recommendations</h4>
                <ul className="space-y-2">
                  {doshaInfo[userProfile.dominantDosha].recommendations.map((rec, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
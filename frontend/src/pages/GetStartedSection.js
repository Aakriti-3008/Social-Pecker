import React from 'react';
import { Instagram, Target, Lightbulb, Calendar, TrendingUp } from 'lucide-react';

const GetStartedSection = ({ onGetStarted }) => {
  const steps = [
    {
      number: "1",
      title: "Connect your Instagram account",
      description: "Securely link your Instagram profile in seconds",
      icon: Instagram,
      image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-pink-500 via-red-500 to-yellow-500'
    },
    {
      number: "2",
      title: "Set your niche and content goals",
      description: "Define your target audience and content strategy",
      icon: Target,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-blue-500 via-cyan-500 to-teal-500'
    },
    {
      number: "3",
      title: "Get personalized Reel and Post ideas",
      description: "AI-powered suggestions tailored to your style",
      icon: Lightbulb,
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-purple-500 via-violet-500 to-fuchsia-500'
    },
    {
      number: "4",
      title: "Create and schedule your content",
      description: "Generate captions, scripts, and plan your posts",
      icon: Calendar,
      image: 'https://images.pexels.com/photos/6476589/pexels-photo-6476589.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-orange-500 via-amber-500 to-yellow-500'
    },
    {
      number: "5",
      title: "Track growth and optimize strategy",
      description: "Monitor analytics and refine your approach",
      icon: TrendingUp,
      image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800',
      gradient: 'from-green-500 via-emerald-500 to-teal-500'
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-50 via-white to-slate-100 relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-bold px-6 py-3 rounded-full shadow-xl mb-6">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            Your Path to Instagram Success
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 leading-tight">
            Get Started in{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                5 Easy Steps
              </span>
              <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 300 12" fill="none">
                <path d="M2 10C80 2 220 2 298 10" stroke="url(#paint0_linear)" strokeWidth="4" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="paint0_linear" x1="0" y1="0" x2="300" y2="0">
                    <stop stopColor="#ec4899"/>
                    <stop offset="0.5" stopColor="#9333ea"/>
                    <stop offset="1" stopColor="#3b82f6"/>
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-light">
            Join <span className="font-bold text-slate-900">50,000+ creators</span> who transformed their Instagram presence.
            <br/>Start your journey to viral success today.
          </p>
        </div>

        <div className="space-y-12 mb-20">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8 md:gap-12 group`}
              >
                <div className={`w-full md:w-[35%] ${isEven ? 'md:pr-8' : 'md:pl-8'}`}>
                  <div className="relative">
                    <div className={`absolute -inset-4 bg-gradient-to-r ${step.gradient} rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-500`}></div>

                    <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 group-hover:border-slate-300 transition-all duration-500  group-hover:shadow-3xl">
                      <div className={`absolute top-0 ${isEven ? 'right-0' : 'left-0'} w-40 h-40 bg-gradient-to-br ${step.gradient} opacity-10 rounded-bl-full`}></div>

                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={step.image}
                          alt={step.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-t ${step.gradient} opacity-20`}></div>

                        <div className={`absolute top-6 ${isEven ? 'left-6' : 'right-6'} w-20 h-20 bg-white rounded-2xl shadow-2xl flex items-center justify-center transform  transition-transform duration-500`}>
                          <div className={`w-16 h-16 bg-gradient-to-br ${step.gradient} rounded-xl flex items-center justify-center`}>
                            <Icon className="text-white" size={32} />
                          </div>
                        </div>
                      </div>

                      <div className="p-8">
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`text-6xl font-black bg-gradient-to-r ${step.gradient} bg-clip-text text-transparent`}>
                            {step.number}
                          </div>
                          <div className={`h-1 flex-1 bg-gradient-to-r ${step.gradient} rounded-full`}></div>
                        </div>
                        <h3 className="text-3xl font-bold text-slate-900 mb-3 leading-tight">
                          {step.title}
                        </h3>
                        <p className="text-lg text-slate-600 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden md:flex w-full md:w-1/2 items-center justify-center">
                  <div className="relative">
                    <div className={`w-32 h-32 bg-gradient-to-br ${step.gradient} rounded-3xl transform rotate-6  transition-transform duration-500 opacity-20`}></div>
                    <div className={`absolute inset-0 w-32 h-32 bg-gradient-to-br ${step.gradient} rounded-3xl transform -rotate-6 group-hover:-rotate-12 transition-transform duration-500 opacity-20`}></div>
                    <div className={`absolute inset-0 flex items-center justify-center text-9xl font-black bg-gradient-to-br ${step.gradient} bg-clip-text text-transparent`}>
                      {step.number}
                    </div>
                  </div>
                </div>

                {index < steps.length - 1 && (
                  <div className={`absolute ${isEven ? 'left-1/2' : 'right-1/2'} hidden md:block`}>
                    <svg className="w-8 h-24 text-slate-300" fill="none" viewBox="0 0 24 96">
                      <path
                        d="M12 0 L12 96"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="8 8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 rounded-3xl blur-2xl opacity-20"></div>

          <div className="relative bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-12 text-center shadow-2xl border border-slate-700">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Instagram?
            </h3>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of creators who are already seeing 10x engagement and explosive follower growth.
            </p>

            <button
              onClick={onGetStarted}
              className="group relative inline-flex items-center justify-center px-12 py-5 text-xl font-bold text-slate-900 bg-white rounded-2xl shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              <span className="relative flex items-center gap-3 group-hover:text-white transition-colors duration-300">
                <Instagram size={28} className=" transition-transform" />
                START YOUR INSTAGRAM GROWTH
              </span>
            </button>

            <div className="flex items-center justify-center gap-8 mt-8 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                14-day free trial
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                Cancel anytime
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default GetStartedSection;

import React from 'react';
import { Check, Sparkles, Clock, TrendingUp, Zap, Users, Lightbulb } from 'lucide-react';

const BenefitsSection = () => {
  const benefits = [
    {
      text: "Save 10+ hours per week on content creation",
      icon: Clock,
      color: "from-blue-500 to-cyan-500"
    },
    {
      text: "Increase engagement by up to 245%",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500"
    },
    {
      text: "Never run out of content ideas",
      icon: Lightbulb,
      color: "from-yellow-500 to-orange-500"
    },
    {
      text: "Post at the perfect time every time",
      icon: Zap,
      color: "from-purple-500 to-pink-500"
    },
    {
      text: "Outperform 85% of Instagram creators",
      icon: Sparkles,
      color: "from-red-500 to-rose-500"
    },
    {
      text: "Get insights from top creators",
      icon: Users,
      color: "from-teal-500 to-cyan-500"
    }
  ];

  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          {/* <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-bold px-5 py-2 rounded-full mb-6 shadow-xl">
            <Sparkles size={16} />
            Trusted by 50,000+ Creators
          </div> */}

          <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight text-slate-900">
            Why Creators Choose{' '}
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              SocialPecker
            </span>
          </h2>

          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Join thousands of successful creators who transformed their Instagram game with our powerful tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative bg-white/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-200 hover:border-slate-300 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`}></div>

                <div className="relative z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <Icon className="text-white" size={28} />
                  </div>

                  <div className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-7 h-7 bg-gradient-to-br ${benefit.color} rounded-full flex items-center justify-center shadow-md mt-1`}>
                      <Check className="text-white" size={16} strokeWidth={3} />
                    </div>
                    <p className="text-lg text-slate-900 font-semibold leading-relaxed">
                      {benefit.text}
                    </p>
                  </div>
                </div>

                <div className={`absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r ${benefit.color} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-b-2xl`}></div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-8 bg-white/80 backdrop-blur-sm rounded-2xl px-8 py-6 border border-slate-200">
            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text mb-2">
                10+
              </div>
              <div className="text-sm text-slate-600 font-medium">Hours Saved Weekly</div>
            </div>

            <div className="w-px h-12 bg-slate-200"></div>

            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text mb-2">
                245%
              </div>
              <div className="text-sm text-slate-600 font-medium">Engagement Boost</div>
            </div>

            <div className="w-px h-12 bg-slate-200"></div>

            <div className="text-center">
              <div className="text-4xl font-black text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text mb-2">
                50K+
              </div>
              <div className="text-sm text-slate-600 font-medium">Happy Creators</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bg-grid-pattern {
          background-image:
            linear-gradient(to right, rgba(0, 0, 0, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
          background-size: 4rem 4rem;
        }
      `}</style>
    </section>
  );
};

export default BenefitsSection;

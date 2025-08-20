import React, { useState, useEffect } from "react";
import { Clock, Calendar, Target, BookOpen, Trophy } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

const CountdownPage = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [isLoaded, setIsLoaded] = useState(false);

  const targetDate = new Date("2025-10-05T09:00:00");

  const calculateTimeLeft = () => {
    const now = new Date();
    const difference = targetDate - now;

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    setTimeLeft(calculateTimeLeft());
    setIsLoaded(true);

    return () => clearInterval(timer);
  }, []);

  const motivationalQuotes = [
    "Success is where preparation and opportunity meet.",
    "Your only limit is your mind.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it."
  ];

  const [currentQuote] = useState(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8ZGVmcz4KICAgIDxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgogICAgICA8cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiLz4KICAgIDwvcGF0dGVybj4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz4KPC9zdmc+')] opacity-10"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="pt-8 pb-4 px-6">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl shadow-lg">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                MDCAT 2025
              </h1>
            </div>
            <Badge variant="outline" className="text-lg px-4 py-2 border-orange-300 text-orange-700">
              <Calendar className="h-4 w-4 mr-2" />
              October 5, 2025
            </Badge>
          </div>
        </header>

        {/* Main Content */}
        <main className="px-6 pb-12">
          <div className="max-w-6xl mx-auto">
            {/* Motivational Header */}
            <div className="text-center mb-12">
              <div className={`transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
                <h2 className="text-6xl md:text-8xl font-black mb-6 text-transparent bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text tracking-tight">
                  DO OR REGRET
                </h2>
                <p className="text-xl md:text-2xl text-gray-700 font-medium max-w-2xl mx-auto leading-relaxed">
                  Every second counts. Make it happen or forever wonder what could have been.
                </p>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className={`mb-16 transition-all duration-1000 delay-300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                {[
                  { label: "DAYS", value: timeLeft.days, color: "from-orange-500 to-red-500" },
                  { label: "HOURS", value: timeLeft.hours, color: "from-red-500 to-pink-500" },
                  { label: "MINUTES", value: timeLeft.minutes, color: "from-pink-500 to-purple-500" },
                  { label: "SECONDS", value: timeLeft.seconds, color: "from-purple-500 to-indigo-500" }
                ].map((item, index) => (
                  <Card 
                    key={item.label} 
                    className={`transform hover:scale-105 transition-all duration-300 delay-${index * 100} border-0 shadow-2xl bg-gradient-to-br ${item.color} text-white overflow-hidden group`}
                  >
                    <CardContent className="p-8 text-center relative">
                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                      <div className="relative z-10">
                        <div className="text-5xl md:text-6xl font-black mb-2 tracking-tight">
                          {String(item.value).padStart(2, '0')}
                        </div>
                        <div className="text-sm md:text-base font-bold tracking-widest opacity-90">
                          {item.label}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Motivational Quote */}
            <div className={`text-center mb-16 transition-all duration-1000 delay-600 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <Card className="max-w-3xl mx-auto border-0 shadow-xl bg-gradient-to-r from-orange-100 to-red-100">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex-shrink-0">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed italic">
                        "{currentQuote}"
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Stats Section */}
            <div className={`transition-all duration-1000 delay-900 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {[
                  { 
                    icon: Clock, 
                    title: "Time Remaining", 
                    value: `${timeLeft.days + Math.floor(timeLeft.hours/24)} Days`, 
                    color: "text-orange-600" 
                  },
                  { 
                    icon: BookOpen, 
                    title: "Study Mode", 
                    value: "Active", 
                    color: "text-red-600" 
                  },
                  { 
                    icon: Trophy, 
                    title: "Goal", 
                    value: "Success", 
                    color: "text-pink-600" 
                  }
                ].map((stat, index) => (
                  <Card key={stat.title} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r from-gray-100 to-gray-200 mb-4`}>
                        <stat.icon className={`h-8 w-8 ${stat.color}`} />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">{stat.title}</h3>
                      <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Footer Message */}
            <div className="text-center mt-16">
              <p className="text-lg text-gray-600 font-medium">
                Make every moment count. Your future self will thank you.
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CountdownPage;
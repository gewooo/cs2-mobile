import { useState, useEffect, type ReactNode } from 'react';
import { Button } from '../components/shadcn/button';
import { Card } from '../components/shadcn/card';
import { ChevronLeft, ChevronRight, Sparkles, Lightbulb, Target } from 'lucide-react';

interface OnboardingPage {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
  gradient: string;
}

const pages: OnboardingPage[] = [
  {
    id: 1,
    title: 'Welcome to CitiSense',
    subtitle: 'Shape Your Community',
    description: 'Share ideas, vote on improvements, and make your city better together.',
    icon: <Sparkles className="w-24 h-24" />,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    title: 'Contribute Your Ideas',
    subtitle: 'Be Heard',
    description: 'Submit feedback about anything from transportation to parks. Your voice matters!',
    icon: <Lightbulb className="w-24 h-24" />,
    gradient: 'from-orange-500 to-yellow-500',
  },
  {
    id: 3,
    title: 'Vote & Discuss',
    subtitle: 'Make Impact',
    description: 'Support ideas you believe in and engage with your community through comments.',
    icon: <Target className="w-24 h-24" />,
    gradient: 'from-green-500 to-emerald-500',
  },
];

interface OnboardingScreenProps {
  onLogin?: () => void;
  onSignup?: () => void;
}

export default function OnboardingScreen({ onLogin, onSignup }: OnboardingScreenProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;

    const timer = setTimeout(() => {
      setCurrentPage((prev) => (prev + 1) % pages.length);
    }, 5000);

    return () => clearTimeout(timer);
  }, [currentPage, autoPlay]);

  const goToPage = (index: number) => {
    setCurrentPage(index);
    setAutoPlay(false);
  };

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % pages.length);
    setAutoPlay(false);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + pages.length) % pages.length);
    setAutoPlay(false);
  };

  const page = pages[currentPage];

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'hsl(var(--background))' }}
    >
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card
            className="shadow-2xl border-0 overflow-hidden"
            style={{ background: 'hsl(var(--card))', color: 'hsl(var(--card-foreground))' }}
          >
            {/* Icon Area */}
            <div
              className={`h-64 bg-gradient-to-br ${page.gradient} flex items-center justify-center text-white relative overflow-hidden`}
            >
              {/* Background animation effect */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 animate-pulse" />
              </div>
              <div className="relative z-10 transition-transform duration-500 transform">
                {page.icon}
              </div>
            </div>

            {/* Content Area */}
            <div className="p-8 space-y-6">
              <div className="text-center space-y-2">
                <p className="text-sm font-semibold text-primary uppercase tracking-wider">
                  {`Step ${currentPage + 1} of ${pages.length}`}
                </p>
                <h2 className="text-3xl font-bold text-foreground">{page.title}</h2>
                <h3 className="text-lg font-semibold text-primary">{page.subtitle}</h3>
              </div>

              <p className="text-center text-muted-foreground text-base leading-relaxed">
                {page.description}
              </p>

              {/* Pagination Dots */}
              <div className="flex justify-center gap-2">
                {pages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToPage(index)}
                    className={`rounded-full transition-all duration-300 ${
                      index === currentPage
                        ? 'h-3 w-8 bg-primary'
                        : 'h-3 w-3 bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`Go to page ${index + 1}`}
                  />
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevPage}
                  className="h-11 w-11"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>

                <div className="flex-1 text-center">
                  <p className="text-sm text-muted-foreground">
                    {currentPage === pages.length - 1 ? 'Ready to begin?' : 'Swipe to continue'}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextPage}
                  className="h-11 w-11"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                {currentPage === pages.length - 1 ? (
                  <>
                    <Button onClick={onSignup} className="w-full h-11 font-semibold" size="lg">
                      Get Started
                    </Button>
                    <Button
                      variant="outline"
                      onClick={onLogin}
                      className="w-full h-11 font-semibold"
                      size="lg"
                    >
                      Already have an account?
                    </Button>
                  </>
                ) : (
                  <Button
                    onClick={nextPage}
                    className="w-full h-11 font-semibold"
                    size="lg"
                  >
                    Next
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Skip Button */}
          <div className="text-center mt-6">
            {currentPage !== pages.length - 1 && (
              <button
                onClick={onSignup}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
              >
                Skip
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 text-center text-xs text-muted-foreground">
        <p>Part of a better city, together</p>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { ArrowRight, PenTool } from "lucide-react";

export function BlogHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-24">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero-background.jpg')",
        }}
      />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="space-y-6 sm:space-y-8 lg:space-y-10">
          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight font-bold">
            Amplify your voice with{" "}
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">
              striking blog posts
            </span>
          </h1>

          {/* Subtitle */}
          <div className="px-2 sm:px-4">
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Transform your ideas into captivating stories that resonate with
              your audience. Join thousands of creators who trust our platform
              to share their unique perspectives with the world.
            </p>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center pt-4 sm:pt-6 lg:pt-8 px-2">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 min-h-[48px]"
            >
              Start Writing Today
              <PenTool className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold backdrop-blur-sm bg-transparent min-h-[48px]"
            >
              Explore Features
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          </div>

          {/* Stats or Social Proof */}
          <div className="pt-8 sm:pt-12 lg:pt-16">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center max-w-2xl sm:max-w-none mx-auto">
              <div className="space-y-1 sm:space-y-2 py-3 sm:py-0">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                  50K+
                </div>
                <div className="text-sm sm:text-base text-gray-300">
                  Active Writers
                </div>
              </div>
              <div className="space-y-1 sm:space-y-2 py-3 sm:py-0">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                  1M+
                </div>
                <div className="text-sm sm:text-base text-gray-300">
                  Stories Published
                </div>
              </div>
              <div className="space-y-1 sm:space-y-2 py-3 sm:py-0">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                  10M+
                </div>
                <div className="text-sm sm:text-base text-gray-300">
                  Monthly Readers
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-2 sm:h-3 bg-white/60 rounded-full mt-1.5 sm:mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}

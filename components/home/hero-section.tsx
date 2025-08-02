import React from "react";
import Image from "next/image";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-purple-600 via-indigo-950 to-indigo-950">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 before:absolute before:left-1/4 before:top-0 before:h-[500px] before:w-[500px] before:rounded-full before:bg-gradient-to-r before:from-violet-600/20 before:to-indigo-600/20 before:blur-3xl z-0" />

      {/* Content */}
      <div className="container relative z-10 mx-auto flex flex-col md:flex-row items-center justify-between gap-12 px-4 py-24 md:py-32 lg:gap-20">
        
        {/* Left Section - Text */}
        <div className="flex-1 text-center md:text-left space-y-8">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-5xl xl:text-7xl leading-tight">
            Explore the world through{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Words
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-base sm:text-lg md:text-xl text-gray-300 md:mx-0">
            Discover insightful articles, thought-provoking stories, and expert perspectives on technology, lifestyle, and innovation.
          </p>

          {/* Buttons */}
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center md:justify-start">
            <Button className="rounded-full text-sm sm:text-base cursor-pointer hover:scale-105 transition">
              Start Reading
            </Button>
            <Button
              className="rounded-full text-sm sm:text-base cursor-pointer hover:scale-105 transition"
              variant="outline"
            >
              Explore Topics
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-8 text-white md:max-w-md">
            <div className="space-y-1">
              <div className="text-2xl font-bold">1K+</div>
              <div className="text-sm text-gray-400">Published Articles</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold">50+</div>
              <div className="text-sm text-gray-400">Expert Writers</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold">10M+</div>
              <div className="text-sm text-gray-400">Monthly Readers</div>
            </div>
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div
            className={cn(
              "relative rounded-2xl overflow-hidden",
              "bg-gradient-to-br from-white/5 to-transparent",
              "border border-primary/20 backdrop-blur-lg",
              "shadow-2xl shadow-indigo-500/10",
              "w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-[400px] xl:h-[400px]"
            )}
          >
            <Image
              src="https://plus.unsplash.com/premium_photo-1661662850226-83c981ed4eba?q=80&w=1932&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Hero Image"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

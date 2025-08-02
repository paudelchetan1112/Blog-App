import React from "react";
import Link from "next/link";
import { Card } from "../ui/card";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

const TopArticle = () => {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-1">
      <Card
        className={cn(
          "group relative overflow-hidden transition-all hover:scale-[1.02]",
          "border border-gray-300/50 dark:border-white/10",
          "bg-white/60 dark:bg-gray-900/50 backdrop-blur-lg rounded-xl shadow-sm"
        )}
      >
        <Link href={`/articles/1234`}>
          <div className="p-5">
            {/* Image */}
            <div className="relative mb-4 h-48 w-full overflow-hidden rounded-xl">
              <Image
                src="https://images.unsplash.com/photo-1677694028118-e4ad83cec03e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFydGljbGVzfGVufDB8fDB8fHww"
                alt="article"
                fill
                className="object-cover"
              />
            </div>

            {/* Author Info */}
            <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
              <Avatar className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center">
                <AvatarImage src="" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <span>Banke Bageshwari Campus</span>
            </div>

            {/* Title */}
            <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">
              How To Admission To This College
            </h3>

            {/* Description */}
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
              IT College
            </p>

            {/* Meta Info */}
            <div className="mt-6 flex items-center justify-between text-xs text-gray-400">
              <span>12 Feb</span>
              <span>12 min read</span>
            </div>
          </div>
        </Link>
      </Card>
    </div>
  );
};

export default TopArticle;

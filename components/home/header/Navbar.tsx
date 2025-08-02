
"use client"
import React from "react";
import { useState } from "react";
import { Menu } from "lucide-react";
import { X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import Link from "next/link";
import SearchInput from "./search-input";
import { Button } from "../../ui/button";
import ToggleMode from "./toggle-mode";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs'


const Navbar = () => {
  const[isMobileMenuOpen,setIsMobileOpen]=useState(false)
  return (
    <div className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex justify-between  mx-auto px-4 sm:px-2 lg:px-8 py-3">
        {/*left Section*/}
        <div className="flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-2xl">
              <span className="bg-gradient-to-r from-purple-600 bg-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Byte
                <span className="text-foreground">Code</span>
              </span>
            </span>
          </Link>
        </div>
        <div className="hidden md:flex items-center md:px-4 gap-6">
          <Link
            href={"/Article"}
            className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
          >
            Article
          </Link>
          <Link
            href={"/Tutorial"}
            className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
          >
            Tutorial
          </Link>
          <Link
            href={"/About"}
            className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href={"/Dashboard"}
            className="text-sm font-medium text-foreground transition-colors hover:text-foreground"
          >
          Dashboard
          </Link>
        </div>
        {/*Search Input*/}
        <div className="flex items-center gap-2">
          <SearchInput/>
        
<ToggleMode/>
{/*user Actions*/}
<div className="hidden md:flex items-center gap-2">
<SignedIn>
  <UserButton/>
</SignedIn>
<SignedOut>
  <Button variant={'outline'} >Login</Button>
  <SignUpButton>
    <Button>SignUp</Button>
  </SignUpButton>
</SignedOut>
</div>
   
        {/*Mobile Menu button*/}
        <Button variant={'ghost'} size={'icon'} onClick={()=>setIsMobileOpen(!isMobileMenuOpen)} className="md:hidden text-muted-foreground hover:text-foreground">
          {
            isMobileMenuOpen?(<X className="h-5 w-5"/>):(<Menu className="h-5 w-5"/>)
          }
        </Button>
        </div>
      </div>
      {/*Mobile Menu*/}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t">
            {/* Search Bar (Mobile) */}
            <div className="px-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search articles..."
                  className="pl-10 w-full focus-visible:ring-1"
                />
              </div>
            </div>

            {/* Mobile Navigation Links */}
            <div className="space-y-2 px-4">
              <Link
                href="/articles"
                className="block px-3 py-2 text-base font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Articles
              </Link>
              <Link
                href="/tutorials"
                className="block px-3 py-2 text-base font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Tutorials
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2 text-base font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/dashboard"
                className="block px-3 py-2 text-base font-medium text-foreground"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
            </div>

            {/* Mobile Auth Buttons */}
            <SignedOut>
              <div className="px-4 flex flex-col gap-2">
                <SignInButton>
                
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </SignInButton>
                <SignUpButton>
                  <Button className="w-full">Sign up</Button>
                </SignUpButton>
                </div>
            </SignedOut>
          </div>
        )}
    </div>
  );
};

export default Navbar;

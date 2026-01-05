"use client";

import Link from "next/link";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import { ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LuBriefcaseBusiness } from "react-icons/lu";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[0.5px] border-gray-300 bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between gap-4 px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="transition-opacity hover:opacity-80">
          <span className="text-2xl font-bold text-primary">AyurGrade</span>
        </Link>

        {/* Search Bar */}
        <div className="hidden flex-1 items-center justify-center px-4  lg:flex lg:px-8">
          <div className="relative w-full max-w-lg ">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground transition-colors" />
            <input
              type="text"
              placeholder="Search Opportunities"
              className="h-10 w-full rounded-full border-[0.5px] border-gray-300 bg-background pl-10 pr-4 text-sm ring-offset-background transition-all placeholder:text-muted-foreground hover:border-primary/50 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-0"
            />

          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden items-center gap-2 md:flex">
          <NavigationMenuPrimitive.Root className="relative">
            <NavigationMenuPrimitive.List className="flex items-center gap-1">
              <NavigationMenuPrimitive.Item>
                <Link
                  href="/internships"
                  className="group inline-flex h-9 w-max items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-all hover:bg-blue-100 hover:text-primary hover:shadow-sm focus:bg-blue-100 focus:text-primary focus:outline-none active:scale-95"
                >
                  Internships
                </Link>
              </NavigationMenuPrimitive.Item>

              <NavigationMenuPrimitive.Item>
                <Link
                  href="/jobs"
                  className="group inline-flex h-9 w-max items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-all hover:bg-blue-100 hover:text-primary hover:shadow-sm focus:bg-blue-100 focus:text-primary focus:outline-none active:scale-95"
                >
                  Jobs
                </Link>
              </NavigationMenuPrimitive.Item>

              <NavigationMenuPrimitive.Item>
                <Link
                  href="/competitions"
                  className="group inline-flex h-9 w-max items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-all hover:bg-blue-100 hover:text-primary hover:shadow-sm focus:bg-blue-100 focus:text-primary focus:outline-none active:scale-95"
                >
                  Competitions
                </Link>
              </NavigationMenuPrimitive.Item>

              <NavigationMenuPrimitive.Item>
                <Link
                  href="/mentorships"
                  className="group inline-flex h-9 w-max items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-all hover:bg-blue-100 hover:text-primary hover:shadow-sm focus:bg-blue-100 focus:text-primary focus:outline-none active:scale-95"
                >
                  Mentorships
                </Link>
              </NavigationMenuPrimitive.Item>

              <NavigationMenuPrimitive.Item>
                <Link
                  href="/practice"
                  className="group inline-flex h-9 w-max items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-all hover:bg-blue-100 hover:text-primary hover:shadow-sm focus:bg-blue-100 focus:text-primary focus:outline-none active:scale-95"
                >
                  Practice
                </Link>
              </NavigationMenuPrimitive.Item>

              <NavigationMenuPrimitive.Item>
                <NavigationMenuPrimitive.Trigger className="group inline-flex h-9 w-max items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-all hover:bg-blue-100 hover:text-primary hover:shadow-sm focus:bg-blue-100 focus:text-primary focus:outline-none active:scale-95 data-[state=open]:bg-blue-100 data-[state=open]:text-primary">
                  More
                  <ChevronDown
                    className="relative ml-1 h-3 w-3 transition duration-300 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </NavigationMenuPrimitive.Trigger>
                <NavigationMenuPrimitive.Content className="absolute right-0 top-full mt-2 w-[220px] rounded-lg border border-border bg-white p-4 shadow-lg data-[motion=from-end]:animate-in data-[motion=to-end]:animate-out data-[motion=from-end]:fade-in data-[motion=to-end]:fade-out data-[motion=from-end]:slide-in-from-right-2 data-[motion=to-end]:slide-out-to-right-2">
                  <ul className="grid gap-2">
                    <li>
                      <Link
                        href="/workshops"
                        className="block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-all hover:bg-blue-100 hover:text-primary hover:shadow-sm focus:bg-blue-100 focus:text-primary active:scale-95"
                      >
                        <div className="text-sm font-medium leading-none">Workshops</div>
                        <p className="mt-1 text-xs text-muted-foreground">Learn new skills</p>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/events"
                        className="block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-all hover:bg-blue-100 hover:text-primary hover:shadow-sm focus:bg-blue-100 focus:text-primary active:scale-95"
                      >
                        <div className="text-sm font-medium leading-none">Events</div>
                        <p className="mt-1 text-xs text-muted-foreground">Network and connect</p>
                      </Link>
                    </li>
                  </ul>
                </NavigationMenuPrimitive.Content>
              </NavigationMenuPrimitive.Item>
            </NavigationMenuPrimitive.List>
          </NavigationMenuPrimitive.Root>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Mobile Search Icon */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </Button>
          <Link href="/business">
            <Button
              variant="outline"
              size="sm"
              className="hidden rounded-full border-[0.5px] border-gray-300 text-blue-600 transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-md active:scale-95 md:inline-flex"
            >
              <LuBriefcaseBusiness />
              For Business
            </Button>
          </Link>

          <Link href="/login">
            <Button
              size="sm"
              className="hidden rounded-full border-[0.5px] border-blac text-primary transition-all hover:border-blue-600 hover:bg-blue-600 hover:text-white hover:shadow-md active:scale-95 md:inline-flex"
            >
              Login
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}

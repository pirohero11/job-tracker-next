import { Briefcase } from "lucide-react";
import NextLink from "next/link";
import { Button } from "@/components/ui/button";

export default function Navbar(){
    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="container mx-auto flex h-16 items-center px-4 justify-between">
                <NextLink href="/" className="flex items-center gap-2 text-xl font-semibold text-primary"> 
                    <Briefcase /> Job Tracker
                </NextLink>
                <div className="flex items-center gap-4">
                    <NextLink href="/sign-in">
                        <Button variant="ghost" className="text-gray-700 Hover:text-black">Log In</Button>
                    </NextLink>
                    <NextLink href="/sign-up">
                        <Button className="bg-primary Hover:bg-primary/90">Start For Free</Button>
                    </NextLink>
                </div>
            </div>
        </nav>
    )
}
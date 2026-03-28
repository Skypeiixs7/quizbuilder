"use client";

import { useAuthActions } from "@convex-dev/auth/react";
import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { LogOut, User } from "lucide-react";
import Image from "next/image";

export default function ConvexUserButton() {
  const user = useQuery(api.auth.currentUser);
  const { signOut } = useAuthActions();

  if (!user) {
    return null;
  }

  const handleSignOut = () => {
    void signOut();
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-2 hover:bg-gray-100"
        >
          {user.image ? (
            <Image
              src={user.image}
              alt={user.name ?? "User"}
              width={24}
              height={24}
              className="rounded-full"
            />
          ) : (
            <User className="h-4 w-4" />
          )}
          <span className="hidden sm:inline-block">
            {user.name ?? user.email}
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56" align="end">
        <div className="space-y-2">
          <div className="px-2 py-1.5 text-sm font-medium">
            {user.name ?? "User"}
          </div>
          <div className="px-2 py-1.5 text-xs text-gray-500">{user.email}</div>
          <hr />
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="w-full justify-start"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign out
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

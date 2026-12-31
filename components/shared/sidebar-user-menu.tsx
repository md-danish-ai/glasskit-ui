"use client";

import { useRouter } from "next/navigation";
import { ChevronsUpDownIcon, KeyRoundIcon, LogOutIcon, UserIcon } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import { useAuth } from "@providers/auth-provider";
import { cn } from "@lib/utils";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}

export function SidebarUserMenu({ collapsed }: { collapsed: boolean }) {
  const router = useRouter();
  const { user, logout } = useAuth();

  const displayName = user?.name ?? "Guest User";
  const displayRole = user?.role ?? "Member";
  const initials = getInitials(displayName);

  const handleSignOut = async () => {
    await logout();
    toast.success("Signed out successfully.");
    router.replace("/");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Open account menu for ${displayName}`}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 text-left transition-all cursor-pointer",
            "hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-ring outline-none",
            collapsed ? "mx-auto size-10 justify-center p-0" : "px-2.5 py-2"
          )}
        >
          <Avatar
            className={cn("shrink-0 border border-white/25", collapsed ? "size-8" : "size-9")}
          >
            <AvatarFallback className="text-xs font-semibold">{initials}</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <>
              <div className="flex flex-1 flex-col leading-tight min-w-0">
                <span className="truncate text-sm font-medium">{displayName}</span>
                <span className="truncate text-[11px] opacity-65">{displayRole}</span>
              </div>
              <ChevronsUpDownIcon className="size-4 shrink-0 opacity-70" />
            </>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side={collapsed ? "right" : "top"}
        align={collapsed ? "end" : "start"}
        sideOffset={8}
        className="w-56"
      >
        <DropdownMenuLabel className="flex items-center gap-2.5 py-2">
          <Avatar className="size-8 shrink-0 border border-white/20">
            <AvatarFallback className="text-xs font-semibold">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col leading-tight min-w-0">
            <span className="truncate text-xs font-semibold">{displayName}</span>
            <span className="truncate text-[11px] font-normal opacity-65">{displayRole}</span>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => toast.info("My Profile clicked")}>
          <UserIcon className="size-4" />
          <span>My Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => toast.info("Change Password clicked")}>
          <KeyRoundIcon className="size-4" />
          <span>Change Password</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onSelect={handleSignOut}>
          <LogOutIcon className="size-4" />
          <span>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

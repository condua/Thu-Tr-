import { Link } from 'react-router-dom';
import { Home, Search, User, PlusCircle, LogOut } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/AuthContext';
import { auth } from '@/firebase';
import { signOut } from 'firebase/auth';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const { user, profile } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2">
          <Home className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary">TrọXinh</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <Link to="/search" className="text-sm font-medium hover:text-primary transition-colors">
            Tìm kiếm
          </Link>
          <Link to="/messages" className="text-sm font-medium hover:text-primary transition-colors">
            Tin nhắn
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/search" className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
            <Search className="h-5 w-5" />
          </Link>
          <Link to="/dashboard" className={cn(buttonVariants({ variant: "outline" }), "hidden sm:flex gap-2")}>
            <PlusCircle className="h-4 w-4" />
            Đăng tin
          </Link>
          
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none">
                <Avatar className="h-8 w-8 cursor-pointer border hover:border-primary transition-colors">
                  <AvatarImage src={user.photoURL || undefined} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                    {user.displayName?.charAt(0) || user.email?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-xl">
                <div className="flex items-center gap-2 p-2 border-b">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                      {user.displayName?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col space-y-0.5">
                    <p className="text-sm font-medium line-clamp-1">{user.displayName || 'Người dùng'}</p>
                    <p className="text-xs text-muted-foreground line-clamp-1">{user.email}</p>
                  </div>
                </div>
                <DropdownMenuItem className="cursor-pointer">
                  <Link to="/profile" className="w-full flex items-center gap-2">
                    <User className="h-4 w-4" /> Trang cá nhân
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Link to="/dashboard" className="w-full flex items-center gap-2">
                    <PlusCircle className="h-4 w-4" /> Quản lý tin đăng
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive gap-2">
                  <LogOut className="h-4 w-4" /> Đăng xuất
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/login" className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
              <User className="h-5 w-5" />
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}


import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" data-testid="link-home">
          <div className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3">
            <BookOpen className="h-6 w-6 text-primary" />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-foreground">국민대학교</span>
              <span className="text-xs text-muted-foreground">중고책 거래</span>
            </div>
          </div>
        </Link>
        
        <nav className="flex items-center gap-4">
          <Link href="/sell" data-testid="link-sell">
            <Button variant="default" size="default" data-testid="button-sell">
              판매하기
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

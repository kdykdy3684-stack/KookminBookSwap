import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface BookCardProps {
  id: number;
  title: string;
  price: number;
  department: string;
  sellerName: string;
  condition?: string;
  onBuyClick: () => void;
}

export default function BookCard({ 
  title, 
  price, 
  department, 
  sellerName,
  condition = "양호",
  onBuyClick 
}: BookCardProps) {
  return (
    <Card className="hover-elevate overflow-hidden" data-testid={`card-book-${title}`}>
      <CardContent className="p-6">
        <div className="space-y-3">
          <h3 className="font-semibold text-lg line-clamp-2 text-foreground" data-testid="text-book-title">
            {title}
          </h3>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs" data-testid="text-department">
              {department}
            </Badge>
            <Badge variant="outline" className="text-xs" data-testid="text-condition">
              {condition}
            </Badge>
          </div>
          <div className="pt-2">
            <p className="text-2xl font-bold text-primary" data-testid="text-price">
              {price.toLocaleString()}원
            </p>
            <p className="text-sm text-muted-foreground mt-1" data-testid="text-seller">
              판매자: {sellerName}
            </p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button 
          className="w-full" 
          onClick={onBuyClick}
          data-testid="button-buy"
        >
          구매하기
        </Button>
      </CardFooter>
    </Card>
  );
}

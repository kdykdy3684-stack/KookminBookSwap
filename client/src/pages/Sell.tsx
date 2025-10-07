import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import Header from "@/components/Header";
import SellForm from "@/components/SellForm";
import Footer from "@/components/Footer";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { InsertBookListing } from "@shared/schema";

export default function Sell() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const createBookMutation = useMutation({
    mutationFn: async (data: InsertBookListing) => {
      return await apiRequest("POST", "/api/books", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/books"] });
      toast({
        title: "판매 등록 완료",
        description: "전공서적 판매가 성공적으로 등록되었습니다.",
      });
      setTimeout(() => setLocation("/"), 1500);
    },
    onError: () => {
      toast({
        title: "등록 실패",
        description: "판매 등록 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (data: any) => {
    createBookMutation.mutate({
      ...data,
      price: parseInt(data.price),
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">전공서적 판매하기</h1>
              <p className="text-muted-foreground">
                판매하실 전공서적 정보를 입력해주세요. 모든 항목은 필수입니다.
              </p>
            </div>
            
            <div className="bg-card border rounded-lg p-6 md:p-8">
              <SellForm onSubmit={handleSubmit} />
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

import { useMutation } from "@tanstack/react-query";
import { Megaphone } from "lucide-react";
import AdForm from "./AdForm";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { InsertAdRequest } from "@shared/schema";

export default function Footer() {
  const { toast } = useToast();

  const createAdMutation = useMutation({
    mutationFn: async (data: InsertAdRequest) => {
      return await apiRequest("POST", "/api/ads", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ads"] });
      toast({
        title: "광고 신청 완료",
        description: "광고 신청이 성공적으로 접수되었습니다.",
      });
    },
    onError: () => {
      toast({
        title: "신청 실패",
        description: "광고 신청 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    },
  });

  const handleAdSubmit = (data: any) => {
    createAdMutation.mutate(data);
  };

  return (
    <footer className="border-t bg-muted/30 mt-12">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <Megaphone className="h-6 w-6 text-primary" />
              <h3 className="text-xl font-bold text-foreground">광고주 모집</h3>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl">
              국민대학교 학생들에게 귀사의 제품과 서비스를 알릴 수 있는 기회입니다.
              광고 신청을 통해 효과적인 마케팅을 시작하세요.
            </p>
            <div className="pt-2">
              <p className="text-sm text-muted-foreground">
                문의: <span className="font-mono text-foreground">010-2377-0491</span>
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="bg-card border rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-4 text-foreground">광고 신청</h4>
              <AdForm onSubmit={handleAdSubmit} />
            </div>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2025 국민대학교 전공서적 중고거래 플랫폼. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

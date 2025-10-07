import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { BookListing, AdRequest } from "@shared/schema";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  const { data: books = [] } = useQuery<BookListing[]>({
    queryKey: ["/api/books"],
    enabled: isLoggedIn,
  });

  const { data: ads = [] } = useQuery<AdRequest[]>({
    queryKey: ["/api/ads"],
    enabled: isLoggedIn,
  });

  const deleteBookMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/books/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/books"] });
      toast({
        title: "삭제 완료",
        description: "책이 삭제되었습니다.",
      });
    },
  });

  const deleteAdMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/ads/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ads"] });
      toast({
        title: "삭제 완료",
        description: "광고 신청이 삭제되었습니다.",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin" && password === "123456") {
      setIsLoggedIn(true);
      console.log('관리자 로그인 성공');
    } else {
      alert("아이디 또는 비밀번호가 올바르지 않습니다.");
    }
  };

  const handleDeleteBook = (id: string) => {
    deleteBookMutation.mutate(id);
  };

  const handleDeleteAd = (id: string) => {
    deleteAdMutation.mutate(id);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl">관리자 로그인</CardTitle>
            <CardDescription>관리자 계정으로 로그인하세요</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">아이디</Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  data-testid="input-admin-username"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">비밀번호</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="123456"
                  data-testid="input-admin-password"
                />
              </div>
              <Button type="submit" className="w-full" data-testid="button-admin-login">
                로그인
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-foreground">관리자 페이지</h1>
          <Button
            variant="outline"
            onClick={() => setIsLoggedIn(false)}
            data-testid="button-logout"
          >
            로그아웃
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>총 판매 등록</CardDescription>
              <CardTitle className="text-3xl" data-testid="text-total-books">{books.length}건</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>광고 신청</CardDescription>
              <CardTitle className="text-3xl" data-testid="text-total-ads">{ads.length}건</CardTitle>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardDescription>관리자 연락처</CardDescription>
              <CardTitle className="text-lg font-mono" data-testid="text-admin-contact">010-2377-0491</CardTitle>
            </CardHeader>
          </Card>
        </div>

        <Tabs defaultValue="books" className="space-y-6">
          <TabsList>
            <TabsTrigger value="books" data-testid="tab-books">판매 등록 관리</TabsTrigger>
            <TabsTrigger value="ads" data-testid="tab-ads">광고 신청 관리</TabsTrigger>
          </TabsList>

          <TabsContent value="books">
            <Card>
              <CardHeader>
                <CardTitle>판매 등록된 책</CardTitle>
                <CardDescription>학생들이 등록한 전공서적 목록</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>책 제목</TableHead>
                      <TableHead>가격</TableHead>
                      <TableHead>판매자</TableHead>
                      <TableHead>학과</TableHead>
                      <TableHead>연락처</TableHead>
                      <TableHead className="text-right">작업</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {books.map((book) => (
                      <TableRow key={book.id} data-testid={`row-book-${book.id}`}>
                        <TableCell className="font-medium">{book.title}</TableCell>
                        <TableCell>{book.price.toLocaleString()}원</TableCell>
                        <TableCell>{book.name}</TableCell>
                        <TableCell>
                          <Badge variant="secondary">{book.department}</Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{book.phone}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteBook(book.id)}
                            data-testid={`button-delete-book-${book.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ads">
            <Card>
              <CardHeader>
                <CardTitle>광고 신청 목록</CardTitle>
                <CardDescription>기업에서 신청한 광고 요청</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>기업명</TableHead>
                      <TableHead>대표자명</TableHead>
                      <TableHead>전화번호</TableHead>
                      <TableHead>이메일</TableHead>
                      <TableHead className="text-right">작업</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {ads.map((ad) => (
                      <TableRow key={ad.id} data-testid={`row-ad-${ad.id}`}>
                        <TableCell className="font-medium">{ad.companyName}</TableCell>
                        <TableCell>{ad.ceoName}</TableCell>
                        <TableCell className="font-mono text-sm">{ad.phone}</TableCell>
                        <TableCell>{ad.email}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteAd(ad.id)}
                            data-testid={`button-delete-ad-${ad.id}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

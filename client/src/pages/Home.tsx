import { useState } from "react";
import Header from "@/components/Header";
import NoticeBanner from "@/components/NoticeBanner";
import BookCard from "@/components/BookCard";
import BuyerModal from "@/components/BuyerModal";
import Footer from "@/components/Footer";

// TODO: remove mock data
const mockBooks = [
  {
    id: 1,
    title: "미적분학 제8판",
    price: 25000,
    department: "수학과",
    sellerName: "김철수",
    sellerEmail: "chulsu@kookmin.ac.kr",
    sellerPhone: "010-1234-5678",
    sellerStudentId: "20201234",
    condition: "양호",
  },
  {
    id: 2,
    title: "경제학원론 - 맨큐의 경제학",
    price: 35000,
    department: "경제학과",
    sellerName: "이영희",
    sellerEmail: "younghee@kookmin.ac.kr",
    sellerPhone: "010-2345-6789",
    sellerStudentId: "20191122",
    condition: "최상",
  },
  {
    id: 3,
    title: "데이터베이스 시스템",
    price: 28000,
    department: "컴퓨터공학부",
    sellerName: "박민수",
    sellerEmail: "minsu@kookmin.ac.kr",
    sellerPhone: "010-3456-7890",
    sellerStudentId: "20203456",
    condition: "양호",
  },
  {
    id: 4,
    title: "유기화학 제9판",
    price: 40000,
    department: "화학과",
    sellerName: "정수연",
    sellerEmail: "suyeon@kookmin.ac.kr",
    sellerPhone: "010-4567-8901",
    sellerStudentId: "20205678",
    condition: "중",
  },
  {
    id: 5,
    title: "회계학원론",
    price: 32000,
    department: "회계학과",
    sellerName: "최지훈",
    sellerEmail: "jihoon@kookmin.ac.kr",
    sellerPhone: "010-5678-9012",
    sellerStudentId: "20196789",
    condition: "양호",
  },
  {
    id: 6,
    title: "건축구조역학",
    price: 38000,
    department: "건축학부",
    sellerName: "강서윤",
    sellerEmail: "seoyun@kookmin.ac.kr",
    sellerPhone: "010-6789-0123",
    sellerStudentId: "20207890",
    condition: "최상",
  },
];

export default function Home() {
  const [selectedBook, setSelectedBook] = useState<typeof mockBooks[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBuyClick = (book: typeof mockBooks[0]) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="container mx-auto px-4 md:px-6 py-8">
          <div className="mb-8">
            <NoticeBanner />
          </div>
          
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-2">판매 중인 전공서적</h1>
            <p className="text-muted-foreground">국민대학교 학생들이 올린 중고 전공서적을 확인하세요</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockBooks.map((book) => (
              <BookCard
                key={book.id}
                {...book}
                onBuyClick={() => handleBuyClick(book)}
              />
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
      
      {selectedBook && (
        <BuyerModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          bookTitle={selectedBook.title}
          sellerName={selectedBook.sellerName}
          sellerEmail={selectedBook.sellerEmail}
          sellerPhone={selectedBook.sellerPhone}
          sellerDepartment={selectedBook.department}
          sellerStudentId={selectedBook.sellerStudentId}
        />
      )}
    </div>
  );
}

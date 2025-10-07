import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import NoticeBanner from "@/components/NoticeBanner";
import BookCard from "@/components/BookCard";
import BuyerModal from "@/components/BuyerModal";
import Footer from "@/components/Footer";
import type { BookListing } from "@shared/schema";

export default function Home() {
  const [selectedBook, setSelectedBook] = useState<BookListing | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: books = [], isLoading } = useQuery<BookListing[]>({
    queryKey: ["/api/books"],
  });

  const handleBuyClick = (book: BookListing) => {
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
          
          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">로딩 중...</p>
            </div>
          ) : books.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">등록된 책이 없습니다.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {books.map((book) => (
                <BookCard
                  key={book.id}
                  id={0}
                  title={book.title}
                  price={book.price}
                  department={book.department}
                  sellerName={book.name}
                  onBuyClick={() => handleBuyClick(book)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
      
      {selectedBook && (
        <BuyerModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          bookTitle={selectedBook.title}
          sellerName={selectedBook.name}
          sellerEmail={selectedBook.email}
          sellerPhone={selectedBook.phone}
          sellerDepartment={selectedBook.department}
          sellerStudentId={selectedBook.studentId}
        />
      )}
    </div>
  );
}

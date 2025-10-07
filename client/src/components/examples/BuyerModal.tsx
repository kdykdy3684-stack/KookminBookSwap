import { useState } from 'react';
import BuyerModal from '../BuyerModal';
import { Button } from '@/components/ui/button';

export default function BuyerModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>모달 열기</Button>
      <BuyerModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        bookTitle="미적분학 - 제8판"
        sellerName="김철수"
        sellerEmail="chulsu@kookmin.ac.kr"
        sellerPhone="010-1234-5678"
        sellerDepartment="수학과"
        sellerStudentId="20201234"
      />
    </>
  );
}

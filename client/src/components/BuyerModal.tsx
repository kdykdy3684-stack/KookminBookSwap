import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { User, Phone, Mail, Hash } from "lucide-react";

interface BuyerModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookTitle: string;
  sellerName: string;
  sellerEmail: string;
  sellerPhone: string;
  sellerDepartment: string;
  sellerStudentId: string;
}

export default function BuyerModal({
  isOpen,
  onClose,
  bookTitle,
  sellerName,
  sellerEmail,
  sellerPhone,
  sellerDepartment,
  sellerStudentId,
}: BuyerModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-buyer-info">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold" data-testid="text-modal-title">판매자 정보</DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground" data-testid="text-book-title">
            {bookTitle}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex items-start gap-3">
            <User className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">이름</p>
              <p className="font-medium text-foreground" data-testid="text-seller-name">{sellerName}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">전화번호</p>
              <p className="font-mono text-lg font-semibold text-foreground" data-testid="text-seller-phone">
                {sellerPhone}
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">이메일</p>
              <p className="text-foreground" data-testid="text-seller-email">{sellerEmail}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Hash className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">학과 / 학번</p>
              <p className="text-foreground" data-testid="text-seller-info">
                {sellerDepartment} / {sellerStudentId}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

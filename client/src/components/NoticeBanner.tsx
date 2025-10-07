import { Phone } from "lucide-react";

export default function NoticeBanner() {
  return (
    <div className="border-l-4 border-primary bg-blue-50 dark:bg-blue-950/20 p-4 rounded-r-lg">
      <div className="flex items-start gap-3">
        <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm text-foreground">
            <span className="font-semibold">책 판매를 완료하면 꼭 문자로 연락 부탁드립니다</span>
            <span className="mx-2">·</span>
            <span className="font-mono">010-2377-0491</span>
          </p>
        </div>
      </div>
    </div>
  );
}

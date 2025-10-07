import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const sellFormSchema = z.object({
  title: z.string().min(1, "책 제목을 입력해주세요"),
  price: z.string().min(1, "가격을 입력해주세요"),
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("올바른 이메일 형식이 아닙니다"),
  department: z.string().min(1, "학과를 선택해주세요"),
  studentId: z.string().min(1, "학번을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
});

type SellFormValues = z.infer<typeof sellFormSchema>;

const departments = [
  "국어국문학과", "영어영문학과", "중어중문학과", "일어일문학과",
  "사학과", "철학과", "행정학과", "정치외교학과",
  "경제학과", "국제통상학과", "경영학부", "회계학과",
  "수학과", "물리학과", "화학과", "생명과학특성화학부",
  "전자공학부", "컴퓨터공학부", "기계공학부", "건축학부",
  "디자인학부", "공연예술학부", "예술학부", "체육학부",
];

interface SellFormProps {
  onSubmit: (data: SellFormValues) => void;
}

export default function SellForm({ onSubmit }: SellFormProps) {
  const form = useForm<SellFormValues>({
    resolver: zodResolver(sellFormSchema),
    defaultValues: {
      title: "",
      price: "",
      name: "",
      email: "",
      department: "",
      studentId: "",
      phone: "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                책 제목 <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="예: 미적분학 제8판" 
                  {...field} 
                  data-testid="input-book-title"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                가격 (원) <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  type="number" 
                  placeholder="예: 25000" 
                  {...field} 
                  data-testid="input-price"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                이름 <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="예: 홍길동" 
                  {...field} 
                  data-testid="input-name"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                학교 이메일 <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  type="email" 
                  placeholder="예: hongGil@kookmin.ac.kr" 
                  {...field} 
                  data-testid="input-email"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="department"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                학과 <span className="text-destructive">*</span>
              </FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="select-department">
                    <SelectValue placeholder="학과를 선택하세요" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="studentId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                학번 <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="예: 20201234" 
                  {...field} 
                  data-testid="input-student-id"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                전화번호 <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="예: 010-1234-5678" 
                  {...field} 
                  data-testid="input-phone"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" size="lg" data-testid="button-submit-sell">
          판매 등록하기
        </Button>
      </form>
    </Form>
  );
}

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

const adFormSchema = z.object({
  companyName: z.string().min(1, "기업명을 입력해주세요"),
  ceoName: z.string().min(1, "대표자명을 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  email: z.string().email("올바른 이메일 형식이 아닙니다"),
});

type AdFormValues = z.infer<typeof adFormSchema>;

interface AdFormProps {
  onSubmit: (data: AdFormValues) => void;
}

export default function AdForm({ onSubmit }: AdFormProps) {
  const form = useForm<AdFormValues>({
    resolver: zodResolver(adFormSchema),
    defaultValues: {
      companyName: "",
      ceoName: "",
      phone: "",
      email: "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="companyName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                기업명 <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="예: (주)국민상사" 
                  {...field} 
                  data-testid="input-company-name"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="ceoName"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">
                대표자명 <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="예: 김대표" 
                  {...field} 
                  data-testid="input-ceo-name"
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
                  placeholder="예: 02-1234-5678" 
                  {...field} 
                  data-testid="input-ad-phone"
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
                이메일 <span className="text-destructive">*</span>
              </FormLabel>
              <FormControl>
                <Input 
                  type="email" 
                  placeholder="예: contact@company.com" 
                  {...field} 
                  data-testid="input-ad-email"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" data-testid="button-submit-ad">
          광고 신청하기
        </Button>
      </form>
    </Form>
  );
}

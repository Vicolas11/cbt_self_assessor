import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ExamLoading() {
  return (
    <div>
      <Skeleton className="h-9 w-1/3 mb-2" />
      <Skeleton className="h-6 w-2/3 mb-6" />

      <Card>
        <CardHeader>
          <Skeleton className="h-5 w-1/4 mb-4" />
          <Skeleton className="h-7 w-full" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
      <div className="flex justify-end mt-6">
        <Skeleton className="h-10 w-24" />
      </div>
    </div>
  );
}

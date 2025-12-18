import { Header } from "@/components/header";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header onRefresh={() => {}} isRefreshing />
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_384px] gap-6 p-4 sm:p-6">
        <main>
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-headline font-semibold">Products</h1>
            <Skeleton className="h-10 w-64" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardContent className="p-4 space-y-3">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <div className="flex justify-between items-center pt-2">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-10 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </main>
        <aside className="hidden lg:block bg-card p-6 rounded-lg shadow-sm">
          <Skeleton className="h-8 w-1/2 mb-6" />
          <div className="space-y-4">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
          <Skeleton className="h-12 w-full mt-8" />
        </aside>
      </div>
    </div>
  );
}

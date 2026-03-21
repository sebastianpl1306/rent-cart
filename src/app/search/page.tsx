'use client';
import { SearchForm } from "@/src/features/search/components";
import { useSearchParams } from "next/navigation";

interface Props {
  initialParams: {
    location: string;
    pickupDate: string;
    returnDate: string;
  };
}

export default function SearchPage({ initialParams }: Props) {
  const searchParams = useSearchParams();
  const location = searchParams.get("location") || initialParams.location;
  const pickupDate = searchParams.get("pickupDate") || initialParams.pickupDate;
  const returnDate = searchParams.get("returnDate") || initialParams.returnDate;

  return (
    <main className="min-h-screen bg-gray-50">
        <div className="bg-[#1A1A2E] py-6 px-4">
        <div className="max-w-7xl mx-auto">
          <SearchForm
            variant="compact"
            initialValues={{ location, pickupDate, returnDate }}
          />
        </div>
      </div>
    </main>
  );
}
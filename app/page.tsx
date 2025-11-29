import Calculator from "@/components/Calculator";
export default function Page() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-2">
      <h1 className="text-3xl font-bold">Ashika's Calculator</h1>
      <Calculator />
    </div>
  );
}

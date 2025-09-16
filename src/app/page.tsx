import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold">Home</h1>
      <button className="bg-blue-500 text-white p-2 cursor-pointer rounded-md hover:bg-blue-600">
        <Link href="/admin/models">
          <span>Models</span>
        </Link>
      </button>
    </div>
  );
}

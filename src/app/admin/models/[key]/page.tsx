import Link from "next/link";
import { getModelByKey, MODELS } from "@/app/admin/models/sharedModels";
import { MdArrowBack } from "react-icons/md";

interface PageProps {
  params: { key: string };
}

export function generateStaticParams() {
  return MODELS.map((m) => ({ key: m.key }));
}

const ModelDetailPage = ({ params }: PageProps) => {
  const model = getModelByKey(params.key);

  if (!model) {
    return (
      <div className="p-5">
        <h1 className="text-2xl font-bold">Model not found</h1>
        <p className="text-gray-400 mt-2">
          No model exists with key: {params.key}
        </p>
        <Link
          href="/admin/models"
          className="text-blue-400 underline mt-4 inline-block"
        >
          Back to Models
        </Link>
      </div>
    );
  }

  const isActive = model.status.toLowerCase() === "active";

  return (
    <div className="p-5 flex flex-col gap-6">
      <div className="flex justify-between items-center border-b border-gray-700 pb-3">
        <h1 className="text-3xl font-bold">{model.name}</h1>
        <Link
          href="/admin/models"
          className="text-blue-400 px-4 py-2 hover:bg-[#333333] hover:text-white transition-all duration-300"
        >
          <MdArrowBack className="inline-block" /> Back
        </Link>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#303030] rounded-md p-5">
          <h2 className="text-xl font-semibold mb-3">Overview</h2>
          <ul className="text-sm text-gray-300 space-y-2">
            <li>
              <span className="text-gray-400">Status:</span> {model.status}
            </li>
            <li>
              <span className="text-gray-400">Parameters:</span>{" "}
              {model.parameters}
            </li>
            <li>
              <span className="text-gray-400">Accuracy:</span> {model.accuracy}
            </li>
            <li>
              <span className="text-gray-400">Last Updated:</span>{" "}
              {model.lastUpdated ?? "—"}
            </li>
            <li>
              <span className="text-gray-400">Key:</span> {model.key}
            </li>
          </ul>
        </div>

        <div className="bg-[#303030] rounded-md p-5">
          <h2 className="text-xl font-semibold mb-3">Actions</h2>
          <div className="flex gap-3">
            <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 text-sm cursor-pointer">
              {isActive ? "Redeploy" : "Deploy"}
            </button>
            <button className="bg-gray-600 hover:bg-gray-700 px-4 py-2 text-sm cursor-pointer">
              Evaluate
            </button>
            <button className="bg-red-600 hover:bg-red-700 px-4 py-2 text-sm cursor-pointer">
              {isActive ? "Deactivate" : "Delete"}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#303030] rounded-md p-5">
        <h2 className="text-xl font-semibold mb-3">Metrics</h2>
        <p className="text-gray-400 text-sm">
          Metrics visualization coming soon.
        </p>
      </section>
    </div>
  );
};

export default ModelDetailPage;

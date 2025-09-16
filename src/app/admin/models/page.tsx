import ModelCard from "@/components/models/ModelCard";
import { IModelInfo } from "@/interfaces/models.interfaces";
import { MODELS } from "@/app/admin/models/sharedModels";
import Link from "next/link";
import { MdAdd } from "react-icons/md";

const Models = () => {
  const models: IModelInfo[] = MODELS;

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold border-b border-gray-700 pb-2">
        Models Management
      </h1>
      <div className="flex flex-wrap gap-[1rem] rounded-md mt-5">
        {models.map((model) => (
          <ModelCard key={model.name} model={model} />
        ))}
        <div className="w-full md:w-1/2 lg:w-1/4 h-full">
          <Link href="/admin/models/create" className="block">
            <button
              title="Create/ Link Model"
              className="cursor-pointer rounded-md bg-[#303030] p-5 hover:bg-[#333333] transition-all duration-300 hover:translate-y-[-5px] aspect-square w-full h-full max-w-[200px] max-h-[200px]"
            >
              <MdAdd className="inline-block text-4xl" />
              <span className="text-sm text-gray-500">Add Model</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Models;

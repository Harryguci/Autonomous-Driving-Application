import Link from "next/link";
import { MdCheckCircle, MdClose } from "react-icons/md";
import { IModelInfo } from "@/interfaces/models.interfaces";

const ModelCard = ({ model }: { model: IModelInfo }) => {
  const isActive = model.status.toLowerCase() === "active";

  return (
    <Link
      href={`/admin/models/${model.key}`}
      className="flex flex-col gap-3 w-full md:w-1/2 lg:w-1/4 h-full bg-[#303030] p-5 hover:bg-[#333333] transition-all duration-300 hover:translate-y-[-5px]"
    >
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold flex-1">{model.name}</h2>
        <span
          className={`text-sm flex items-center gap-1 ${
            isActive ? "text-green-500" : "text-gray-400"
          }`}
        >
          {isActive ? (
            <MdCheckCircle className="inline-block" />
          ) : (
            <MdClose className="inline-block" />
          )}{" "}
          <span>{model.status}</span>
        </span>
      </div>
      <div className="flex flex-col gap-2 text-sm text-gray-500">
        <span>
          <b>Parameters:</b> {model.parameters}
        </span>
        <span>
          <b>Accuracy:</b> {model.accuracy}
        </span>
        <span>
          <b>Last Updated:</b> {model.lastUpdated ?? "—"}
        </span>
      </div>
    </Link>
  );
};

export default ModelCard;

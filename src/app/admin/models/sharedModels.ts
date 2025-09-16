import { IModelInfo } from "@/components/models/ModelCard";

export const MODELS: IModelInfo[] = [
  {
    name: "Autonomous Driving Model",
    status: "Active",
    parameters: 100,
    accuracy: 100,
    lastUpdated: "2025-01-01 12:00:00",
    key: "autonomous-driving-model",
  },
  {
    name: "GPT Model",
    status: "Inactive",
    parameters: 100,
    accuracy: 100,
    lastUpdated: "2025-01-01 12:00:00",
    key: "gpt-model",
  },
];

export const getModelByKey = (key: string): IModelInfo | undefined =>
  MODELS.find((m) => m.key === key);



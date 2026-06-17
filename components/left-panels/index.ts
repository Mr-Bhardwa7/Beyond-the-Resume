import React from "react";
import NeuralClonePanel from "./NeuralClonePanel";
import CareerMatrixPanel from "./CareerMatrixPanel";
import ProjectPreviewPanel from "./ProjectPreviewPanel";
import NetworkModulePanel from "./NetworkModulePanel";

export const leftPanelMap: Record<string, React.FC<any>> = {
  NeuralClonePanel,
  CareerMatrixPanel,
  ProjectPreviewPanel,
  NetworkModulePanel,
};

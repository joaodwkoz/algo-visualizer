export type NodeInfo = {
  value: number;
};

export type Node = {
  info: NodeInfo;
};

export type NodeSnapshot = {
  node: Node;
  isCurrent: boolean;
  isMarked: boolean;
};

export type Edge = {
  node1: Node;
  node2: Node;
};

export type EdgeSnapshot = {
  node1: NodeSnapshot;
  node2: NodeSnapshot;
};

export type GraphSnapshot = {
  edges: EdgeSnapshot[];
  nodes: NodeSnapshot[];
  nextNodes: Node[];
  previousNodes: Node[];
};

export type Graph = {
  edges: Edge[];
  nodes: Node[];
};

export type Stepper = {
  snapshots: GraphSnapshot[];
  currentStep: number;
};

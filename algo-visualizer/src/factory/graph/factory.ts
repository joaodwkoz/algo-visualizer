import { parseNodes, stringifyNode } from "../../algorithms/graphs/utils";
import type {
  Edge,
  EdgeSnapshot,
  Graph,
  GraphSnapshot,
  Node,
  NodeSnapshot,
} from "../../types/types";

export function createNodeSnapshot(
  node: Node,
  isCurrent: boolean,
  isMarked: boolean,
): NodeSnapshot {
  const nodeSnapshot: NodeSnapshot = {
    node,
    isCurrent,
    isMarked,
  };

  return nodeSnapshot;
}

export function createEdgeSnapshot(
  edge: Edge,
  nodesSnapshotsMap: Map<string, NodeSnapshot>,
): EdgeSnapshot {
  const stringifiedNode1 = stringifyNode(edge.node1);
  const stringifiedNode2 = stringifyNode(edge.node2);

  const node1 = nodesSnapshotsMap.get(stringifiedNode1);
  const node2 = nodesSnapshotsMap.get(stringifiedNode2);

  const edgeSnapshot: EdgeSnapshot = {
    node1,
    node2,
  };

  return edgeSnapshot;
}

export function createGraphSnapshot(
  graph: Graph,
  currentNode: string,
  visitedNodes: Set<string>,
  nextNodes: string[],
  previousNodes: string[],
): GraphSnapshot {
  const nodesSnapshotsMap: Map<string, NodeSnapshot> = new Map<
    string,
    NodeSnapshot
  >();

  for (const node of graph.nodes) {
    const stringifiedNode = stringifyNode(node);

    const nodeSnapshot = createNodeSnapshot(
      node,
      currentNode === stringifiedNode,
      visitedNodes.has(stringifiedNode),
    );

    nodesSnapshotsMap.set(stringifiedNode, nodeSnapshot);
  }

  const edgesSnapshots: EdgeSnapshot[] = [];
  for (const edge of graph.edges) {
    const edgeSnapshot = createEdgeSnapshot(edge, nodesSnapshotsMap);

    edgesSnapshots.push(edgeSnapshot);
  }

  const graphSnapshot: GraphSnapshot = {
    edges: edgesSnapshots,
    nodes: Array.from(nodesSnapshotsMap.values()),
    nextNodes: parseNodes(nextNodes),
    previousNodes: parseNodes(previousNodes),
  };

  return graphSnapshot;
}

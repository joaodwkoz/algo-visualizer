import { createGraphSnapshot } from "../../factory/graph/factory";
import type { Graph, GraphSnapshot, Node } from "../../types/types";
import { createAdjacencyMap, stringifyNode } from "../../utils/graphs/utils";

export function dfs(
  graph: Graph,
  starterNode: Node,
  bidirectional: boolean = false,
): GraphSnapshot[] {
  const snapshots: GraphSnapshot[] = [];

  const stringifiedStarterNode = stringifyNode(starterNode);

  const visitedNodes: Set<string> = new Set<string>();
  const stack: string[] = [stringifiedStarterNode];

  const previousNodes: string[] = [];

  const adjacencyMap: Map<string, Set<string>> = createAdjacencyMap(
    graph,
    bidirectional,
  );

  while (stack.length > 0) {
    const current: string = stack.pop()!;

    if (visitedNodes.has(current)) {
      continue;
    }

    visitedNodes.add(current);

    const auxArray: string[] = [];
    for (const neighbor of adjacencyMap.get(current) ?? new Set<string>()) {
      if (!visitedNodes.has(neighbor)) {
        auxArray.push(neighbor);
      }
    }
    auxArray.reverse();

    stack.push(...auxArray);

    const filteredStack = stack.filter((node) => !visitedNodes.has(node));
    const currentSnapshot = createGraphSnapshot(
      graph,
      current,
      visitedNodes,
      filteredStack,
      previousNodes,
    );
    snapshots.push(currentSnapshot);

    previousNodes.push(current);
  }

  return snapshots;
}

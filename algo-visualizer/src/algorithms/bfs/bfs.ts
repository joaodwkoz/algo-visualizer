import { createGraphSnapshot } from "../../factory/graph/factory";
import type { Graph, GraphSnapshot, Node } from "../../types/types";
import { createAdjacencyMap, stringifyNode } from "../graphs/utils";

export function bfs(
  graph: Graph,
  starterNode: Node,
  bidirectional: boolean = false,
): GraphSnapshot[] {
  const snapshots: GraphSnapshot[] = [];

  const stringifiedStarterNode = stringifyNode(starterNode);

  const visitedNodes: Set<string> = new Set<string>([stringifiedStarterNode]);
  const queue: string[] = [stringifiedStarterNode];

  const previousNodes: string[] = [];

  const adjacencyMap: Map<string, Set<string>> = createAdjacencyMap(
    graph,
    bidirectional,
  );

  while (queue.length > 0) {
    const current: string = queue.shift() as string;

    for (const neighbor of adjacencyMap.get(current) ?? new Set<string>()) {
      if (!visitedNodes.has(neighbor)) {
        visitedNodes.add(neighbor);
        queue.push(neighbor);
      }
    }

    const currentSnapshot = createGraphSnapshot(
      graph,
      current,
      visitedNodes,
      queue,
      previousNodes,
    );
    snapshots.push(currentSnapshot);

    previousNodes.push(current);
  }

  return snapshots;
}

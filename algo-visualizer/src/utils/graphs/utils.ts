import type { Graph, Node } from "../../types/types";

export function createAdjacencyMap(
  graph: Graph,
  bidirectional: boolean = false,
): Map<string, Set<string>> {
  const adjacencyMap: Map<string, Set<string>> = new Map<string, Set<string>>();

  for (const node of graph.nodes) {
    const stringifiedNode = stringifyNode(node);

    adjacencyMap.set(stringifiedNode, new Set<string>());
  }

  for (const edge of graph.edges) {
    const stringifiedNode1 = stringifyNode(edge.node1);
    const stringifiedNode2 = stringifyNode(edge.node2);

    const neighborsNode1 = adjacencyMap.get(stringifiedNode1);

    if (neighborsNode1) {
      neighborsNode1.add(stringifiedNode2);
    }

    if (bidirectional) {
      const neighborsNode2 = adjacencyMap.get(stringifiedNode2);

      if (neighborsNode2) {
        neighborsNode2.add(stringifiedNode1);
      }
    }
  }

  return adjacencyMap;
}

export function stringifyNode(node: Node): string {
  return JSON.stringify(node);
}

export function stringifyNodes(nodes: Node[]): string[] {
  const stringifiedNodes = nodes.map((node: Node) => stringifyNode(node));

  return stringifiedNodes;
}

export function parseNode(node: string): Node {
  return JSON.parse(node);
}

export function parseNodes(nodes: string[]): Node[] {
  const parsedNodes = nodes.map((node: string) => parseNode(node));

  return parsedNodes;
}

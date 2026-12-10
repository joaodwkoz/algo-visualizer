import type { Edge, Graph, Node } from "../../types/types";
import { fisherYatesShuffle } from "../fisher-yates/fisher-yates-shuffle";

export function createDirectedGraph(
  nodeCount: number = 10,
  edgeCount: number = 10,
  startFromZero: boolean = false,
): Graph {
  const nodesList: Node[] = createNodeList(nodeCount, startFromZero);

  const allPossibleEdges: Edge[] = generateAllPossibleEdges(nodesList);
  const shuffledPossibleEdgesList: Edge[] = fisherYatesShuffle<Edge>([
    ...allPossibleEdges,
  ]);

  const edgesList: Edge[] = shuffledPossibleEdgesList.slice(0, edgeCount);

  const graph: Graph = {
    edges: edgesList,
    nodes: nodesList,
  };

  return graph;
}

function createNodeList(nodeCount: number, startFromZero: boolean): Node[] {
  const nodes: Node[] = Array.from(
    { length: nodeCount },
    (_, i: number): Node => {
      return {
        info: {
          value: i + (startFromZero ? 0 : 1),
        },
      };
    },
  );

  return nodes;
}

function generateAllPossibleEdges(nodesList: Node[]): Edge[] {
  const edges: Edge[] = [];

  for (const node1 of nodesList) {
    for (const node2 of nodesList) {
      if (node1 !== node2) {
        edges.push(createEdge(node1, node2));
      }
    }
  }

  return edges;
}

function createEdge(node1: Node, node2: Node): Edge {
  const edge: Edge = {
    node1,
    node2,
  };

  return edge;
}

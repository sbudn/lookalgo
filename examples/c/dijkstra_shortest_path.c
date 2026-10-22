#include <stdio.h>

/* 对应 dijkstra_shortest_path.py:A 到各点的最短路径(非负权)。 */

enum { V = 4, INF = 1000000 };

static const char *names[V] = {"A", "B", "C", "D"};
static const int graph[V][V] = {
    {0, 1, 4, 0},
    {0, 0, 2, 5},
    {0, 0, 0, 1},
    {0, 0, 0, 0},
};

int main(void) {
    int distance[V];
    int settled[V] = {0};

    for (int i = 0; i < V; i++) {
        distance[i] = INF;
    }
    distance[0] = 0;

    for (int round = 0; round < V; round++) {
        int current = -1;
        for (int v = 0; v < V; v++) {       /* 未定型中距离最小者 */
            if (!settled[v] && (current == -1 || distance[v] < distance[current])) {
                current = v;
            }
        }
        settled[current] = 1;
        for (int v = 0; v < V; v++) {       /* 松弛出边 */
            if (graph[current][v] && distance[current] + graph[current][v] < distance[v]) {
                distance[v] = distance[current] + graph[current][v];
            }
        }
    }

    printf("A 到各点的最短距离： {");
    for (int i = 0; i < V; i++) {
        printf("%s'%s': %d", i == 0 ? "" : ", ", names[i], distance[i]);
    }
    printf("}\n");
    return 0;
}

#include <stdio.h>
#include <assert.h>

/* 对应 dijkstra_shortest_path.py:A 到各点的最短路径(非负权)。 */

enum { V = 4, INF = 1000000 };

static const char *names[V] = {"A", "B", "C", "D"};
static const int graph[V][V] = {
    {0, 1, 4, INF},
    {INF, 0, 2, 5},
    {INF, INF, 0, 1},
    {INF, INF, INF, 0},
};

int main(void) {
    int distance[V], parent[V];
    int settled[V] = {0};

    for (int i = 0; i < V; i++) {
        distance[i] = INF;
        parent[i] = -1;
        for (int j = 0; j < V; j++) assert(graph[i][j] >= 0);
    }
    distance[0] = 0;

    for (int round = 0; round < V; round++) {
        int current = -1;
        for (int v = 0; v < V; v++) {       /* 未定型中距离最小者 */
            if (!settled[v] && (current == -1 || distance[v] < distance[current])) {
                current = v;
            }
        }
        if (current == -1 || distance[current] == INF) break;
        settled[current] = 1;
        for (int v = 0; v < V; v++) {       /* 松弛出边 */
            if (graph[current][v] != INF && distance[current] + graph[current][v] < distance[v]) {
                distance[v] = distance[current] + graph[current][v];
                parent[v] = current;
            }
        }
    }

    printf("A 到各点的最短距离： {");
    for (int i = 0; i < V; i++) {
        printf("%s'%s': %d", i == 0 ? "" : ", ", names[i], distance[i]);
    }
    printf("}\n");
    int path[V], count = 0;
    for (int v = 3; v != -1; v = parent[v]) path[count++] = v;
    assert(distance[3] == 4 && count == 4);
    printf("A 到 D：");
    while (count) printf(" %s", names[path[--count]]);
    printf("\n");
    return 0;
}

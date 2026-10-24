#include <stdio.h>
#include <assert.h>

/* 对应 floyd_astar.py:Floyd 三重循环求全源最短路。 */

enum { V = 4, INF = 1000000 };

static const char *names[V] = {"A", "B", "C", "D"};

int main(void) {
    /* 初始:对角 0,有边填权值,无边 INF */
    const int edges[V][V] = {
        {0, 1, 4, INF},
        {INF, 0, 2, 5},
        {INF, INF, 0, 1},
        {INF, INF, INF, 0},
    };
    int dist[V][V], next[V][V];
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            dist[i][j] = edges[i][j];
            if (i == j && dist[i][j] > 0) dist[i][j] = 0;
            next[i][j] = dist[i][j] == INF ? -1 : j;
        }
    }

    for (int k = 0; k < V; k++) {           /* k 必须在最外层 */
        for (int i = 0; i < V; i++) {
            for (int j = 0; j < V; j++) {
                if (dist[i][k] == INF || dist[k][j] == INF) {
                    continue;               /* 双 ∞ 不相加,防溢出 */
                }
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                    next[i][j] = next[i][k];
                }
            }
        }
    }

    for (int i = 0; i < V; i++) {
        if (dist[i][i] < 0) { puts("negative cycle: no finite all-pairs answer"); return 1; }
    }
    printf("A 到 D： %d；路径 A", dist[0][3]);
    if (next[0][3] >= 0) {
        int v = 0, steps = 0;
        while (v != 3) { assert(steps++ < V); v = next[v][3]; printf(" -> %s", names[v]); }
    }
    printf("\n");
    assert(dist[0][3] == 4 && next[3][0] == -1);
    printf("全源距离矩阵：\n");
    for (int i = 0; i < V; i++) {
        printf("  %s [", names[i]);
        for (int j = 0; j < V; j++) {
            if (dist[i][j] >= INF) {
                printf(j == 0 ? "inf" : ", inf");
            } else {
                printf(j == 0 ? "%d" : ", %d", dist[i][j]);
            }
        }
        printf("]\n");
    }
    return 0;
}

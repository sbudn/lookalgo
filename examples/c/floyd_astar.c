#include <stdio.h>

/* 对应 floyd_astar.py:Floyd 三重循环求全源最短路。 */

enum { V = 4, INF = 1000000 };

static const char *names[V] = {"A", "B", "C", "D"};

int main(void) {
    /* 初始:对角 0,有边填权值,无边 INF */
    const int edges[V][V] = {
        {0, 1, 4, 0},
        {0, 0, 2, 5},
        {0, 0, 0, 1},
        {0, 0, 0, 0},
    };
    int dist[V][V];
    for (int i = 0; i < V; i++) {
        for (int j = 0; j < V; j++) {
            if (i == j) {
                dist[i][j] = 0;
            } else if (edges[i][j]) {
                dist[i][j] = edges[i][j];
            } else {
                dist[i][j] = INF;
            }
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
                }
            }
        }
    }

    printf("A 到 D： %d\n", dist[0][3]);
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

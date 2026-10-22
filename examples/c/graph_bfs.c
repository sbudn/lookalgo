#include <stdio.h>

/* 对应 graph_bfs.py：按邻接顺序搜索，同时记录无权最短距离。 */
int main(void) {
    int adjacency[5][3] = {
        {1, 2, -1},  /* A -> B, C */
        {0, 3, -1},  /* B -> A, D */
        {0, 3, -1},  /* C -> A, D */
        {1, 2, -1},  /* D -> B, C */
        {-1, -1, -1} /* E */
    };
    char names[5] = {'A', 'B', 'C', 'D', 'E'};
    int distance[5];
    for (int i = 0; i < 5; i++) distance[i] = -1;

    int queue[5], head = 0, tail = 0;
    queue[tail++] = 0; /* 从 A 出发 */
    distance[0] = 0;

    printf("访问顺序：");
    while (head < tail) {
        int node = queue[head++];
        printf(" %c", names[node]);
        for (int i = 0; i < 3; i++) {
            int neighbor = adjacency[node][i];
            if (neighbor >= 0 && distance[neighbor] < 0) {
                distance[neighbor] = distance[node] + 1;
                queue[tail++] = neighbor;
            }
        }
    }
    printf("\n距离：");
    for (int i = 0; i < 4; i++) printf(" %c=%d", names[i], distance[i]);
    printf("\n");
    return 0;
}

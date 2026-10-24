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
    int distance[5], parent[5];
    for (int i = 0; i < 5; i++) distance[i] = parent[i] = -1;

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
                parent[neighbor] = node;
                queue[tail++] = neighbor;
            }
        }
    }
    printf("\n距离：");
    for (int i = 0; i < 4; i++) printf(" %c=%d", names[i], distance[i]);
    printf("\n");
    /* 首次入队时记父节点；不可达点 distance 为 -1，不恢复路径。 */
    int path[5], length = 0;
    for (int v = 3; v != -1; v = parent[v]) path[length++] = v;
    printf("A 到 D 的路径：");
    while (length) printf(" %c", names[path[--length]]);
    printf("\nE 不可达：%s\n", distance[4] == -1 ? "yes" : "no");
    return 0;
}

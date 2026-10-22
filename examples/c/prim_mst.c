#include <stdio.h>

/* 对应 prim_mst.py:从 A 出发,每次拉进离树最近的顶点。 */

enum { V = 4, INF = 1000000 };

static const char *names[V] = {"A", "B", "C", "D"};
/* 邻接矩阵:0 表示无边 */
static const int w[V][V] = {
    {0, 1, 3, 0},
    {1, 0, 2, 5},
    {3, 2, 0, 4},
    {0, 5, 4, 0},
};

int main(void) {
    int in_tree[V] = {0};
    int best[V], parent[V];

    for (int i = 0; i < V; i++) {
        best[i] = INF;
        parent[i] = -1;
    }
    in_tree[0] = 1; /* 起点 A */
    for (int v = 0; v < V; v++) {
        if (w[0][v]) {
            best[v] = w[0][v];
            parent[v] = 0;
        }
    }

    int total = 0;
    printf("Prim 选边： [");
    int first = 1;
    for (int round = 1; round < V; round++) {
        int pick = -1;
        for (int v = 0; v < V; v++) {      /* 树外 best 最小的点 */
            if (!in_tree[v] && (pick == -1 || best[v] < best[pick])) {
                pick = v;
            }
        }
        in_tree[pick] = 1;
        total += best[pick];
        printf("%s(%s, %s, %d)", first ? "" : ", ", names[parent[pick]], names[pick], best[pick]);
        first = 0;
        for (int v = 0; v < V; v++) {      /* 松弛 */
            if (w[pick][v] && !in_tree[v] && w[pick][v] < best[v]) {
                best[v] = w[pick][v];
                parent[v] = pick;
            }
        }
    }
    printf("]\n");
    printf("总权值： %d\n", total);
    return 0;
}

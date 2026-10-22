#include <stdio.h>

/* 对应 kruskal_mst.py:按权值升序考察边,并查集判环。 */

typedef struct {
    int u, v, w;
} Edge;

enum { V = 4 };

static int parent[V];

static int find(int x) {
    while (parent[x] != x) {
        x = parent[x];
    }
    return x;
}

int main(void) {
    const char *names[V] = {"A", "B", "C", "D"};
    Edge edges[] = {{0, 1, 1}, {1, 2, 2}, {0, 2, 3}, {2, 3, 4}};
    int edge_total = 4;

    for (int i = 0; i < V; i++) {
        parent[i] = i;
    }

    /* 按权值升序:四条边恰好已有序,换成插入排序更通用 */
    for (int i = 1; i < edge_total; i++) {
        Edge key = edges[i];
        int j = i - 1;
        while (j >= 0 && edges[j].w > key.w) {
            edges[j + 1] = edges[j];
            j--;
        }
        edges[j + 1] = key;
    }

    int mst_u[V], mst_v[V], mst_w[V];
    int mst_count = 0;
    for (int i = 0; i < edge_total && mst_count < V - 1; i++) {
        int ra = find(edges[i].u);
        int rb = find(edges[i].v);
        if (ra != rb) {
            parent[ra] = rb; /* 合并两个分量 */
            mst_u[mst_count] = edges[i].u;
            mst_v[mst_count] = edges[i].v;
            mst_w[mst_count] = edges[i].w;
            mst_count++;
        }
    }

    int total = 0;
    printf("Kruskal 选边： [");
    for (int i = 0; i < mst_count; i++) {
        printf("%s(%s, %s, %d)", i == 0 ? "" : ", ", names[mst_u[i]], names[mst_v[i]], mst_w[i]);
        total += mst_w[i];
    }
    printf("]\n");
    printf("总权值： %d\n", total);
    return 0;
}

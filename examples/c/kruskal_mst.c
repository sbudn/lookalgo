#include <stdio.h>
#include <stdlib.h>
#include <assert.h>

/* 对应 kruskal_mst.py:按权值升序考察边,并查集判环。 */

typedef struct {
    int u, v, w;
} Edge;

enum { V = 4 };

static int parent[V], size[V];

static int find(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

static int compare(const void *a, const void *b) {
    int x = ((const Edge *)a)->w, y = ((const Edge *)b)->w;
    return (x > y) - (x < y);
}

int main(void) {
    const char *names[V] = {"A", "B", "C", "D"};
    Edge edges[] = {{0, 1, 1}, {1, 2, 2}, {0, 2, 3}, {2, 3, 4}};
    int edge_total = 4;

    for (int i = 0; i < V; i++) {
        parent[i] = i;
        size[i] = 1;
    }

    /* C 标准没有规定 qsort 的最坏时间界；排序成本取决于实现。 */
    qsort(edges, edge_total, sizeof(Edge), compare);

    int mst_u[V], mst_v[V], mst_w[V];
    int mst_count = 0;
    for (int i = 0; i < edge_total && mst_count < V - 1; i++) {
        int ra = find(edges[i].u);
        int rb = find(edges[i].v);
        if (ra != rb) {
            if (size[ra] < size[rb]) { int t = ra; ra = rb; rb = t; }
            parent[rb] = ra;
            size[ra] += size[rb];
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
    printf("%s\n", mst_count == V - 1 ? "connected: spanning tree" : "disconnected: spanning forest");
    assert(total == 7 && mst_count == V - 1);
    return 0;
}

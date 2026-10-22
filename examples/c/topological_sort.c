#include <stdio.h>

/* 对应 topological_sort.py:Kahn 算法(入度为零者入队)。 */

enum { V = 4, MAXE = 8 };

static const char *names[V] = {"准备", "编码", "测试", "发布"};
/* 依赖链:0→1→2→3 */
static int succ[V][V];      /* succ[u][v] = 1 表示 u→v */
static int succ_count[V];
static int indegree[V];

static void add_edge(int u, int v) {
    succ[u][succ_count[u]++] = v;
    indegree[v]++;
}

int main(void) {
    add_edge(0, 1);
    add_edge(1, 2);
    add_edge(2, 3);

    int ready[V], front = 0, rear = 0;
    for (int v = 0; v < V; v++) {
        if (indegree[v] == 0) {
            ready[rear++] = v;
        }
    }

    int order[V], order_count = 0;
    while (front < rear) {
        int node = ready[front++];
        order[order_count++] = node;
        for (int i = 0; i < succ_count[node]; i++) {
            int nxt = succ[node][i];
            if (--indegree[nxt] == 0) {
                ready[rear++] = nxt;
            }
        }
    }

    printf("拓扑序列： [");
    for (int i = 0; i < order_count; i++) {
        printf("%s%s", i == 0 ? "" : ", ", names[order[i]]);
    }
    printf("]\n");
    printf("是否覆盖全部活动： %s\n", order_count == V ? "True" : "False");
    return 0;
}

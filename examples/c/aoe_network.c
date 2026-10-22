#include <stdio.h>

/* 对应 aoe_network.py:先拓扑排序,再按序递推各事件最早开始时间与总工期。 */

enum { V = 4, MAXE = 8 };

static const char *names[V] = {"A", "B", "C", "D"};
static int succ[V][V];
static int weight[V][V];
static int succ_count[V];
static int indegree[V];

static void add_edge(int u, int v, int w) {
    succ[u][succ_count[u]] = v;
    weight[u][succ_count[u]] = w;
    succ_count[u]++;
    indegree[v]++;
}

int main(void) {
    add_edge(0, 1, 3);
    add_edge(0, 2, 2);
    add_edge(1, 3, 4);
    add_edge(2, 3, 6);

    int queue[V], front = 0, rear = 0;
    for (int v = 0; v < V; v++) {
        if (indegree[v] == 0) {
            queue[rear++] = v;
        }
    }

    int order[V], order_count = 0;
    int earliest[V] = {0};
    while (front < rear) {
        int u = queue[front++];
        order[order_count++] = u;
        for (int i = 0; i < succ_count[u]; i++) {
            int v = succ[u][i];
            int w = weight[u][i];
            if (earliest[u] + w > earliest[v]) {  /* 取最慢前置 */
                earliest[v] = earliest[u] + w;
            }
            if (--indegree[v] == 0) {
                queue[rear++] = v;
            }
        }
    }

    printf("拓扑序： [");
    for (int i = 0; i < order_count; i++) {
        printf("%s%s", i == 0 ? "" : ", ", names[order[i]]);
    }
    printf("]\n");
    printf("各事件最早开始时间： {");
    for (int i = 0; i < V; i++) {
        printf("%s'%s': %d", i == 0 ? "" : ", ", names[i], earliest[i]);
    }
    printf("}\n");
    printf("总工期： %d\n", earliest[V - 1]);
    return 0;
}

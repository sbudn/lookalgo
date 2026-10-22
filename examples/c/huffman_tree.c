#include <stdio.h>

/* 对应 huffman_tree.py:每次取两个最小权值合并,直到只剩一个节点。 */

enum { N = 3 };

int main(void) {
    int weights[N] = {1, 2, 3};
    int heap[N * 2]; /* 新合并的节点也放进来,最多 2N-1 个 */
    int size = N;

    for (int i = 0; i < N; i++) {
        heap[i] = weights[i];
    }
    for (int i = 1; i < size; i++) { /* 小规模:插入式建最小堆 */
        int child = i;
        while (child > 0) {
            int parent = (child - 1) / 2;
            if (heap[parent] <= heap[child]) {
                break;
            }
            int tmp = heap[parent]; heap[parent] = heap[child]; heap[child] = tmp;
            child = parent;
        }
    }

    printf("合并步骤（取出, 取出, 合并）： [");
    int first = 1;
    while (size > 1) {
        int a = heap[0];                /* 弹出最小 */
        heap[0] = heap[--size];
        for (int idx = 0;;) {            /* 下滤恢复堆序 */
            int smallest = idx, left = 2 * idx + 1, right = 2 * idx + 2;
            if (left < size && heap[left] < heap[smallest]) smallest = left;
            if (right < size && heap[right] < heap[smallest]) smallest = right;
            if (smallest == idx) break;
            int tmp = heap[idx]; heap[idx] = heap[smallest]; heap[smallest] = tmp;
            idx = smallest;
        }
        int b = heap[0];                /* 再弹一个最小 */
        heap[0] = heap[--size];
        for (int idx = 0;;) {
            int smallest = idx, left = 2 * idx + 1, right = 2 * idx + 2;
            if (left < size && heap[left] < heap[smallest]) smallest = left;
            if (right < size && heap[right] < heap[smallest]) smallest = right;
            if (smallest == idx) break;
            int tmp = heap[idx]; heap[idx] = heap[smallest]; heap[smallest] = tmp;
            idx = smallest;
        }
        int merged = a + b;
        heap[size++] = merged;          /* 新节点入堆 */
        for (int i = size - 1; i > 0;) {
            int parent = (i - 1) / 2;
            if (heap[parent] <= heap[i]) break;
            int tmp = heap[parent]; heap[parent] = heap[i]; heap[i] = tmp;
            i = parent;
        }
        printf("%s(%d, %d, %d)", first ? "" : ", ", a, b, merged);
        first = 0;
    }
    printf("]\n");
    printf("根的权值： %d\n", heap[0]);
    return 0;
}

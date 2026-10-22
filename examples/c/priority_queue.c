#include <stdio.h>

/* 对应 priority_queue.py：小根堆实现按优先级出队，sift_up 上浮、sift_down 下沉。 */

typedef struct {
    int priority;
    const char *name;
} Task;

/* 上浮：新元素比父小就交换，直到不小于父或到根 */
static void sift_up(Task *heap, int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[parent].priority <= heap[i].priority) break;
        Task tmp = heap[parent];
        heap[parent] = heap[i];
        heap[i] = tmp;
        i = parent;
    }
}

/* 下沉：与优先级更小的孩子交换，直到压住两个孩子或到叶 */
static void sift_down(Task *heap, int n, int i) {
    while (1) {
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        int best = i;
        if (left < n && heap[left].priority < heap[best].priority) best = left;
        if (right < n && heap[right].priority < heap[best].priority) best = right;
        if (best == i) break;
        Task tmp = heap[best];
        heap[best] = heap[i];
        heap[i] = tmp;
        i = best;
    }
}

/* 取堆顶：尾元素搬到顶再下沉 */
static Task heap_pop(Task *heap, int *n) {
    Task top = heap[0];
    heap[0] = heap[*n - 1];
    (*n)--;
    sift_down(heap, *n, 0);
    return top;
}

int main(void) {
    Task heap[8];
    int n = 0;

    heap[n++] = (Task){2, "整理笔记"};
    heap[n++] = (Task){1, "交作业"};
    heap[n++] = (Task){3, "休息"};
    for (int i = n / 2 - 1; i >= 0; i--) { /* 自底向建堆，O(n) */
        sift_down(heap, n, i);
    }

    printf("按优先级出队：");
    while (n > 0) {
        printf(" %s", heap_pop(heap, &n).name);
    }
    printf("\n");

    heap[n++] = (Task){3, "休息"};
    heap[n++] = (Task){1, "交作业"};
    for (int i = n / 2 - 1; i >= 0; i--) {
        sift_down(heap, n, i);
    }
    heap[n] = (Task){0, "灭火"}; /* 新元素放数组尾，上浮两步到顶 */
    n++;
    sift_up(heap, n - 1);

    printf("插入最高优先级后出队： %s\n", heap_pop(heap, &n).name);
    return 0;
}

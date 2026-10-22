#include <stdio.h>

/* 对应 heap.py:最小堆的上浮与下滤,用数组存储完全二叉树。 */

static void sift_up(int heap[], int index) {
    while (index > 0) {
        int parent = (index - 1) / 2;
        if (heap[parent] <= heap[index]) {
            break;
        }
        int tmp = heap[parent]; heap[parent] = heap[index]; heap[index] = tmp;
        index = parent;
    }
}

static void sift_down(int heap[], int size, int index) {
    while (1) {
        int smallest = index, left = 2 * index + 1, right = 2 * index + 2;
        if (left < size && heap[left] < heap[smallest]) {
            smallest = left;
        }
        if (right < size && heap[right] < heap[smallest]) {
            smallest = right;
        }
        if (smallest == index) {
            break;
        }
        int tmp = heap[index]; heap[index] = heap[smallest]; heap[smallest] = tmp;
        index = smallest;
    }
}

static void print_heap(const char *label, const int heap[], int size) {
    printf("%s [", label);
    for (int i = 0; i < size; i++) {
        printf(i == 0 ? "%d" : ", %d", heap[i]);
    }
    printf("]\n");
}

int main(void) {
    int heap[8];
    int size = 0;
    int values[] = {5, 1, 4};

    for (int i = 0; i < 3; i++) {
        heap[size++] = values[i];
        sift_up(heap, size - 1);
    }
    print_heap("依次入堆后：", heap, size);

    int root = heap[0];
    heap[0] = heap[--size];
    sift_down(heap, size, 0);
    printf("取出堆顶 %d 后：", root);
    printf("[");
    for (int i = 0; i < size; i++) {
        printf(i == 0 ? "%d" : ", %d", heap[i]);
    }
    printf("]\n");
    return 0;
}

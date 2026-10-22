#include <stdio.h>

/* 对应 sorting_overview.py:检查有序性,并演示稳定排序保持相等元素原序。 */

typedef struct {
    int key;
    const char *tag;
} Item;

static int is_sorted(const int values[], int n) {
    for (int i = 0; i + 1 < n; i++) {
        if (values[i] > values[i + 1]) {
            return 0;
        }
    }
    return 1;
}

/* 插入排序:稳定,相等元素不会被换到前面。 */
static void stable_insert_sort(Item items[], int n) {
    for (int i = 1; i < n; i++) {
        Item cur = items[i];
        int j = i - 1;
        while (j >= 0 && items[j].key > cur.key) { /* 严格大于才后移 */
            items[j + 1] = items[j];
            j--;
        }
        items[j + 1] = cur;
    }
}

static void print_items(const char *label, const Item items[], int n) {
    printf("%s [", label);
    for (int i = 0; i < n; i++) {
        printf("%s(%d, %s)", i == 0 ? "" : ", ", items[i].key, items[i].tag);
    }
    printf("]\n");
}

int main(void) {
    int data[5] = {5, 1, 4, 2, 3};
    printf("原数组已有序： %s\n", is_sorted(data, 5) ? "True" : "False");

    for (int i = 1; i < 5; i++) { /* 简单插入排序验证有序性 */
        int cur = data[i], j = i - 1;
        while (j >= 0 && data[j] > cur) {
            data[j + 1] = data[j];
            j--;
        }
        data[j + 1] = cur;
    }
    printf("排序后已有序： %s\n", is_sorted(data, 5) ? "True" : "False");

    Item pairs[4] = {{5, "a"}, {1, "b"}, {5, "c"}, {2, "d"}};
    stable_insert_sort(pairs, 4);
    print_items("稳定排序后：", pairs, 4);
    return 0;
}

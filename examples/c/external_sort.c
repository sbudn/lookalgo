#include <stdio.h>

/* 对应 external_sort.py:两路归并,循环合并多个有序段。 */

enum { MAXN = 16 };

static int merge_two(const int a[], int na, const int b[], int nb, int out[]) {
    int i = 0, j = 0, k = 0;
    while (i < na && j < nb) {
        if (a[i] <= b[j]) {   /* 相等时左段先出,保持稳定 */
            out[k++] = a[i++];
        } else {
            out[k++] = b[j++];
        }
    }
    while (i < na) {
        out[k++] = a[i++];
    }
    while (j < nb) {
        out[k++] = b[j++];
    }
    return k;
}

static void print_array(const char *label, const int a[], int n) {
    printf("%s [", label);
    for (int i = 0; i < n; i++) {
        printf(i == 0 ? "%d" : ", %d", a[i]);
    }
    printf("]\n");
}

int main(void) {
    int runs[3][3] = {{1, 5, 9}, {2, 6, 10}, {3, 7, 11}};
    int sizes[3] = {3, 3, 3};

    int merged[MAXN] = {1, 5, 9};
    int merged_size = 3;
    for (int r = 1; r < 3; r++) {
        int tmp[MAXN];
        merged_size = merge_two(merged, merged_size, runs[r], sizes[r], tmp);
        for (int i = 0; i < merged_size; i++) {
            merged[i] = tmp[i];
        }
    }

    print_array("两两归并结果：", merged, merged_size);

    /* 简易 k 路:直接对三段做归并以展示结果一致 */
    int all[MAXN];
    int total = 0;
    int idx[3] = {0};
    while (1) {
        int best = -1, best_run = -1;
        for (int r = 0; r < 3; r++) {
            if (idx[r] < sizes[r] && (best == -1 || runs[r][idx[r]] < best)) {
                best = runs[r][idx[r]];
                best_run = r;
            }
        }
        if (best == -1) {
            break;
        }
        all[total++] = best;
        idx[best_run]++;
    }
    print_array("k 路归并结果：", all, total);
    return 0;
}

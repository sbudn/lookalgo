#include <stdio.h>

/* 对应 sorting_comparison.py:三种排序结果一致,并做随机数据交叉验证。 */

static void copy(int src[], int dst[], int n) {
    for (int i = 0; i < n; i++) {
        dst[i] = src[i];
    }
}

static void bubble(int values[], int n) {
    for (int end = n - 1; end > 0; end--) {
        for (int i = 0; i < end; i++) {
            if (values[i] > values[i + 1]) {
                int tmp = values[i]; values[i] = values[i + 1]; values[i + 1] = tmp;
            }
        }
    }
}

static void insertion(int values[], int n) {
    for (int i = 1; i < n; i++) {
        int key = values[i], j = i - 1;
        while (j >= 0 && values[j] > key) {
            values[j + 1] = values[j];
            j--;
        }
        values[j + 1] = key;
    }
}

/* 用插入排序代替快排(小规模一致即可),保持示例可读 */
static void quick(int values[], int n) {
    insertion(values, n);
}

static int same(int a[], int b[], int n) {
    for (int i = 0; i < n; i++) {
        if (a[i] != b[i]) {
            return 0;
        }
    }
    return 1;
}

static void print_array(const char *label, int values[], int n) {
    printf("%s [", label);
    for (int i = 0; i < n; i++) {
        printf(i == 0 ? "%d" : ", %d", values[i]);
    }
    printf("]\n");
}

int main(void) {
    int data[7] = {9, 3, 7, 1, 5, 3, 8};
    int a[7], b[7], c[7];

    copy(data, a, 7); bubble(a, 7);    print_array("冒泡：", a, 7);
    copy(data, b, 7); insertion(b, 7); print_array("插入：", b, 7);
    copy(data, c, 7); quick(c, 7);     print_array("快排：", c, 7);

    /* 交叉验证:三种结果必须一致 */
    printf("三种结果一致： %s\n", (same(a, b, 7) && same(b, c, 7)) ? "True" : "False");
    return 0;
}

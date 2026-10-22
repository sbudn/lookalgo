#include <stdio.h>

/* 对应 deque.py：两端都能进出，环形数组实现（上一课的队列只开了两扇门）。 */

enum { SIZE = 8 };

static int buf[SIZE];
static int left = 0, right = 0, count = 0;
/* 约定：left 指最左元素，right 指最右元素的下一格（右端开区间） */

static void push_left(int v) {
    left = (left - 1 + SIZE) % SIZE; /* 先加再模：防负数取模（C 的 % 符号随被除数） */
    buf[left] = v;
    count++;
}

static void push_right(int v) {
    buf[right] = v;
    right = (right + 1) % SIZE;
    count++;
}

static int pop_left(void) {
    int v = buf[left];
    left = (left + 1) % SIZE;
    count--;
    return v;
}

static int pop_right(void) {
    right = (right - 1 + SIZE) % SIZE; /* 同样先加再模 */
    int v = buf[right];
    count--;
    return v;
}

static void print_deque(const char *label) {
    printf("%s： [", label);
    for (int i = 0; i < count; i++) {
        printf(i == 0 ? "%d" : ", %d", buf[(left + i) % SIZE]);
    }
    printf("]\n");
}

int main(void) {
    push_right(2);
    push_right(3);
    push_left(1);
    push_right(4);
    print_deque("双向队列");
    printf("左端出： %d\n", pop_left());
    printf("右端出： %d\n", pop_right());
    print_deque("剩余");
    return 0;
}

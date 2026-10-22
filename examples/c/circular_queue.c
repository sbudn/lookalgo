#include <stdio.h>

/* 对应 circular_queue.py：定长数组 + 取模游标，出队腾出的格子循环复用。 */

enum { SIZE = 4 };

static int queue[SIZE];
static int front = 0, rear = 0, count = 0;

static void enqueue(int value) {
    queue[rear] = value;
    rear = (rear + 1) % SIZE; /* 越过末尾就回绕 */
    count++;
}

static int dequeue(void) {
    int value = queue[front];
    /* Python 版此处还把格子置 None 便于打印，C 版不需要 */
    front = (front + 1) % SIZE;
    count--;
    return value;
}

int main(void) {
    enqueue(1);
    enqueue(2);
    enqueue(3);
    printf("出队： %d\n", dequeue());
    enqueue(4);
    enqueue(5);
    printf("队列内容： [%d, %d, %d, %d] front = %d rear = %d\n",
           queue[0], queue[1], queue[2], queue[3], front, rear);
    return 0;
}

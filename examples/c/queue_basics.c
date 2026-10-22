#include <stdio.h>

/* 对应 queue_basics.py：先进先出，出队的一头移动，入队的另一头跟进。 */
#define CAP 8

int queue[CAP];
int head = 0, tail = 0, length = 0;

void enqueue(int v) {
    queue[tail] = v;
    tail = (tail + 1) % CAP;
    length++;
}

int dequeue(void) {
    int v = queue[head];
    head = (head + 1) % CAP;
    length--;
    return v;
}

int main(void) {
    for (int i = 1; i <= 3; i++) enqueue(i);
    printf("出队 -> %d\n", dequeue());
    enqueue(4);
    printf("再入队 4，队列（头→尾）：");
    for (int i = 0; i < length; i++) printf(" %d", queue[(head + i) % CAP]);
    printf("\n");
    return 0;
}

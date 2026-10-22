#include <stdio.h>

/* 对应 stack_queue.py：同一批数据，栈后进先出，队列先进先出。 */
#define CAP 8

int stack_data[CAP];
int stack_top = 0;
int queue_data[CAP];
int queue_head = 0, queue_tail = 0, queue_len = 0;

void push(int v) { stack_data[stack_top++] = v; }
int pop(void) { return stack_data[--stack_top]; }

void enqueue(int v) {
    queue_data[queue_tail] = v;
    queue_tail = (queue_tail + 1) % CAP;
    queue_len++;
}

int dequeue(void) {
    int v = queue_data[queue_head];
    queue_head = (queue_head + 1) % CAP;
    queue_len--;
    return v;
}

int main(void) {
    int data[3] = {1, 2, 3};
    for (int i = 0; i < 3; i++) {
        push(data[i]);
        enqueue(data[i]);
    }
    printf("栈（LIFO）取出：");
    while (stack_top > 0) printf(" %d", pop());
    printf("\n队列（FIFO）取出：");
    while (queue_len > 0) printf(" %d", dequeue());
    printf("\n");
    return 0;
}

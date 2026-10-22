#include <stdio.h>
#include <stdlib.h>

/* 对应 doubly_linked_list.py：prev/next 双指针，双向遍历与插入。 */
typedef struct Node {
    int value;
    struct Node *prev;
    struct Node *next;
} Node;

int main(void) {
    /* 建链：每条逻辑边成对赋值 */
    Node *a = malloc(sizeof(Node));
    Node *b = malloc(sizeof(Node));
    Node *c = malloc(sizeof(Node));
    a->value = 1;
    b->value = 2;
    c->value = 3;
    a->prev = NULL;
    a->next = b;
    b->prev = a;
    b->next = c;
    c->prev = b;
    c->next = NULL;

    Node *head = a;
    Node *tail = c;

    printf("正向：");
    for (Node *p = head; p != NULL; p = p->next) {
        printf(" %d ->", p->value);
    }
    printf(" NULL\n");

    printf("反向：");
    for (Node *p = tail; p != NULL; p = p->prev) {
        printf(" %d ->", p->value);
    }
    printf(" NULL\n");

    /* 在 b 之后插入 9：先把 s 两侧填好，再让邻居回指 */
    Node *d = malloc(sizeof(Node));
    d->value = 9;
    d->prev = b;
    d->next = c;
    b->next = d;
    c->prev = d;

    printf("插入后：");
    for (Node *p = head; p != NULL; p = p->next) {
        printf(" %d ->", p->value);
    }
    printf(" NULL\n");

    /* 沿一个方向走一遍逐个 free 即可 */
    while (head != NULL) {
        Node *next = head->next;
        free(head);
        head = next;
    }
    return 0;
}

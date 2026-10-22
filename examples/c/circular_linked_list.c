#include <stdio.h>
#include <stdlib.h>

/* 对应 circular_linked_list.py：尾指回头成环，遍历与插入。 */
typedef struct Node {
    int value;
    struct Node *next;
} Node;

int main(void) {
    /* 建环：1 -> 2 -> 3 -> 回到 1 */
    Node *a = malloc(sizeof(Node));
    Node *b = malloc(sizeof(Node));
    Node *c = malloc(sizeof(Node));
    a->value = 1;
    b->value = 2;
    c->value = 3;
    a->next = b;
    b->next = c;
    c->next = a;

    /* 遍历一圈：回到起点即停（比节点身份，不比值） */
    Node *start = a;
    Node *node = a;
    printf("环形遍历：");
    do {
        printf(" %d ->", node->value);
        node = node->next;
    } while (node != start);
    printf(" (回到 %d)\n", start->value);

    /* 环上插入 9：先接后断，与单向链表相同 */
    Node *new = malloc(sizeof(Node));
    new->value = 9;
    new->next = a->next;
    a->next = new;

    printf("插入后：");
    node = start;
    do {
        printf(" %d ->", node->value);
        node = node->next;
    } while (node != start);
    printf(" (回到 %d)\n", start->value);

    /* 释放：先断环成单向链，再逐个 free，避免重复释放 */
    Node *tail = a;
    while (tail->next != start) {
        tail = tail->next;
    }
    tail->next = NULL;
    while (start != NULL) {
        Node *next = start->next;
        free(start);
        start = next;
    }
    return 0;
}

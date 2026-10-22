#include <stdio.h>
#include <stdlib.h>

/* 对应 linked_list.py：节点与连接，头部后插入 15。 */
typedef struct Node {
    int value;
    struct Node *next;
} Node;

int main(void) {
    Node *head = NULL;

    /* 尾部插入 10、20、30 */
    Node **cursor = &head;
    for (int v = 10; v <= 30; v += 10) {
        Node *node = malloc(sizeof(Node));
        node->value = v;
        node->next = NULL;
        *cursor = node;
        cursor = &node->next;
    }

    /* 在头节点之后插入 15：先接右侧，再接左侧 */
    Node *inserted = malloc(sizeof(Node));
    inserted->value = 15;
    inserted->next = head->next;
    head->next = inserted;

    printf("遍历：");
    for (Node *p = head; p != NULL; p = p->next) {
        printf(" %d ->", p->value);
    }
    printf(" NULL\n");

    while (head != NULL) {
        Node *next = head->next;
        free(head);
        head = next;
    }
    return 0;
}

#include <stdio.h>
#include <stdlib.h>

/* 对应 linked_list_insert_delete.py：中间插入与删除，只改两条指针。 */
typedef struct Node {
    int value;
    struct Node *next;
} Node;

static void print_list(const char *label, Node *head) {
    printf("%s：", label);
    for (Node *p = head; p != NULL; p = p->next) {
        printf(" %d ->", p->value);
    }
    printf(" NULL\n");
}

int main(void) {
    Node *head = malloc(sizeof(Node));
    head->value = 1;
    head->next = malloc(sizeof(Node));
    head->next->value = 2;
    head->next->next = malloc(sizeof(Node));
    head->next->next->value = 3;
    head->next->next->next = NULL;

    /* 插入 9：先接（9 握住 2），后断（1 改指 9） */
    Node *inserted = malloc(sizeof(Node));
    inserted->value = 9;
    inserted->next = head->next;
    head->next = inserted;
    print_list("插入后", head);

    /* 删除 9：1 跨过 9 直接指向 2，再释放 9 的内存 */
    Node *dead = head->next;
    head->next = dead->next;
    free(dead);
    print_list("删除后", head);

    while (head != NULL) {
        Node *next = head->next;
        free(head);
        head = next;
    }
    return 0;
}

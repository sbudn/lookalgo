#include <stdio.h>
#include <stdlib.h>

/* 对应 linked_list_reverse_concat.py：三指针就地反转与串接。 */
typedef struct Node {
    int value;
    struct Node *next;
} Node;

static Node *build(const int *values, int n) {
    Node *head = NULL;
    for (int i = n - 1; i >= 0; i--) {
        Node *node = malloc(sizeof(Node));
        node->value = values[i];
        node->next = head;
        head = node;
    }
    return head;
}

static void print_list(const char *label, Node *head) {
    printf("%s：", label);
    for (Node *p = head; p != NULL; p = p->next) {
        printf(" %d ->", p->value);
    }
    printf(" NULL\n");
}

/* 三指针反转：抢救、掉头、右移；返回新头 */
static Node *reverse(Node *head) {
    Node *prev = NULL;
    Node *current = head;
    while (current != NULL) {
        Node *nxt = current->next;
        current->next = prev;
        prev = current;
        current = nxt;
    }
    return prev;
}

/* 串接：a 为空返回 b，否则走到 a 的尾挂上 b，返回 a */
static Node *concat(Node *a, Node *b) {
    if (a == NULL) {
        return b;
    }
    Node *tail = a;
    while (tail->next != NULL) {
        tail = tail->next;
    }
    tail->next = b;
    return a;
}

int main(void) {
    int one_to_three[3] = {1, 2, 3};
    Node *a = build(one_to_three, 3);

    a = reverse(a);
    print_list("反转 a", a);

    int arr_b[2] = {1, 2};
    int arr_c[2] = {3, 4};
    Node *merged = concat(build(arr_b, 2), build(arr_c, 2));
    print_list("串接 b+c", merged);

    while (a != NULL) {
        Node *next = a->next;
        free(a);
        a = next;
    }
    while (merged != NULL) {
        Node *next = merged->next;
        free(merged);
        merged = next;
    }
    return 0;
}

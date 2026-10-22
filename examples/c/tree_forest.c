#include <stdio.h>

/* 对应 tree_forest.py:左孩子右兄弟表示法——left = 第一个孩子,right = 下一个兄弟。 */

typedef struct Node {
    const char *value;
    struct Node *left;  /* 第一个孩子 */
    struct Node *right; /* 下一个兄弟 */
} Node;

static void show(const Node *node, int depth) {
    if (node) {
        for (int i = 0; i < depth; i++) {
            printf("  ");
        }
        printf("%s\n", node->value);
        show(node->left, depth + 1);  /* 下探孩子:加深一层 */
        show(node->right, depth);     /* 平移兄弟:深度不变 */
    }
}

int main(void) {
    Node a = {"A", NULL, NULL};
    Node b = {"B", NULL, NULL};
    Node c = {"C", NULL, NULL};
    Node d = {"D", NULL, NULL};

    a.left = &b;      /* A 的第一个孩子 */
    b.right = &c;     /* B 的下一个兄弟 C */
    b.left = &d;      /* B 的孩子 D */

    show(&a, 0);
    printf("A 的左孩子是 %s ；%s 的右兄弟是 %s\n", a.left->value, b.value, b.right->value);
    return 0;
}

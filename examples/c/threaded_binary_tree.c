#include <stdio.h>

/* 对应 threaded_binary_tree.py:线索二叉树的中序遍历(不用栈与递归)。 */

typedef struct Node {
    int value;
    struct Node *left, *right;
    int left_thread, right_thread; /* 1 = 该指针是线索,指向中序前驱/后继 */
} Node;

static Node a, b, c;

/* 右子树(或整棵树)中序起点:一路向左,直到没有真左孩子。 */
static Node *first_inorder(Node *node) {
    while (node && node->left && !node->left_thread) {
        node = node->left;
    }
    return node;
}

int main(void) {
    b.value = 2; b.left = &a; b.right = &c; b.left_thread = 0; b.right_thread = 0;
    a.value = 1; a.left = NULL; a.right = &b; a.left_thread = 0; a.right_thread = 1;
    c.value = 3; c.left = &b; c.right = NULL; c.left_thread = 1; c.right_thread = 0;

    int order[8];
    int count = 0;
    Node *node = first_inorder(&b);
    while (node) {
        order[count++] = node->value;
        if (node->right_thread) {
            node = node->right;                /* 沿线索一步到后继 */
        } else {
            node = first_inorder(node->right); /* 真右孩子:下探右子树最左 */
        }
    }

    printf("线索中序： [");
    for (int i = 0; i < count; i++) {
        printf(i == 0 ? "%d" : ", %d", order[i]);
    }
    printf("]\n");
    return 0;
}

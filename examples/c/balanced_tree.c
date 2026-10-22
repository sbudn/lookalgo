#include <stdio.h>

/* 对应 balanced_tree.py:LL 失衡的右旋修复,旋转不改变中序。 */

typedef struct Node {
    int value;
    struct Node *left, *right;
} Node;

static int height(const Node *node) {
    if (!node) {
        return 0;
    }
    int lh = height(node->left);
    int rh = height(node->right);
    return 1 + (lh > rh ? lh : rh);
}

static int balance_factor(const Node *node) {
    return height(node->left) - height(node->right);
}

static Node *rotate_right(Node *y) {
    Node *x = y->left;
    y->left = x->right; /* x 的右孩子过继给 y 当左孩子 */
    x->right = y;       /* y 降为 x 的右孩子 */
    return x;           /* x 成为新根 */
}

static void inorder(const Node *node, int out[], int *count) {
    if (node) {
        inorder(node->left, out, count);
        out[(*count)++] = node->value;
        inorder(node->right, out, count);
    }
}

int main(void) {
    Node n3 = {3, NULL, NULL};
    Node n2 = {2, NULL, NULL};
    Node n1 = {1, NULL, NULL};
    n3.left = &n2;
    n2.left = &n1;

    Node *root = &n3;
    printf("旋转前根的平衡因子： %d\n", balance_factor(root));

    root = rotate_right(root);
    printf("旋转后根： %d 平衡因子： %d\n", root->value, balance_factor(root));

    int out[8];
    int count = 0;
    inorder(root, out, &count);
    printf("中序仍有序： [");
    for (int i = 0; i < count; i++) {
        printf(i == 0 ? "%d" : ", %d", out[i]);
    }
    printf("]\n");
    return 0;
}

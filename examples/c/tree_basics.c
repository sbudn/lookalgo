#include <stdio.h>

/* 对应 tree_basics.py：同一棵树的前序遍历与层序遍历。 */
typedef struct TreeNode {
    char label;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

void preorder(const TreeNode *node) {
    if (!node) {
        return;
    }
    printf("%c ", node->label);
    preorder(node->left);
    preorder(node->right);
}

void level_order(const TreeNode *root) {
    const TreeNode *queue[8];
    int head = 0, tail = 0;
    queue[tail++] = root;
    while (head < tail) {
        const TreeNode *node = queue[head++];
        printf("%c ", node->label);
        if (node->left) queue[tail++] = node->left;
        if (node->right) queue[tail++] = node->right;
    }
}

int main(void) {
    TreeNode d = {'D', NULL, NULL};
    TreeNode b = {'B', &d, NULL};
    TreeNode c = {'C', NULL, NULL};
    TreeNode a = {'A', &b, &c};
    printf("前序遍历：");
    preorder(&a);
    printf("\n层序遍历：");
    level_order(&a);
    printf("\n");
    return 0;
}

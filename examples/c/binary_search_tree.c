#include <stdio.h>
#include <stdlib.h>

/* 对应 binary_search_tree.py:插入建树,中序遍历得到升序序列。 */

typedef struct Node {
    int value;
    struct Node *left, *right;
} Node;

static Node *insert(Node *root, int value) {
    if (!root) {
        Node *node = malloc(sizeof(Node));
        node->value = value;
        node->left = node->right = NULL;
        return node;
    }
    if (value < root->value) {
        root->left = insert(root->left, value); /* 走左 */
    } else {
        root->right = insert(root->right, value); /* 相等或更大走右 */
    }
    return root;
}

static void inorder(const Node *node, int out[], int *count) {
    if (node) {
        inorder(node->left, out, count);
        out[(*count)++] = node->value;
        inorder(node->right, out, count);
    }
}

/* 后序释放:先放孩子,再放自己,避免踩到悬空指针。 */
static void free_tree(Node *node) {
    if (node) {
        free_tree(node->left);
        free_tree(node->right);
        free(node);
    }
}

int main(void) {
    Node *root = NULL;
    int keys[] = {8, 3, 10, 1, 6};
    for (int i = 0; i < 5; i++) {
        root = insert(root, keys[i]);
    }

    int out[8];
    int count = 0;
    inorder(root, out, &count);

    printf("中序遍历（升序）： [");
    for (int i = 0; i < count; i++) {
        printf(i == 0 ? "%d" : ", %d", out[i]);
    }
    printf("]\n");

    free_tree(root);
    return 0;
}

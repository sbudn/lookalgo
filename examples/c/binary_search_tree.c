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
        if (!node) exit(EXIT_FAILURE);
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

static Node *search(Node *root, int key) {
    while (root) {
        if (root->value == key) return root;
        root = key < root->value ? root->left : root->right;
    }
    return NULL;
}

static Node *delete_key(Node *root, int key) {
    if (!root) return NULL;
    if (key < root->value) root->left = delete_key(root->left, key);
    else if (key > root->value) root->right = delete_key(root->right, key);
    else {
        if (!root->left || !root->right) {
            Node *replacement = root->left ? root->left : root->right;
            free(root);
            return replacement;
        }
        Node *successor = root->right;
        while (successor->left) successor = successor->left;
        root->value = successor->value;
        root->right = delete_key(root->right, successor->value);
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

    if (!search(root, 6) || search(root, 5)) return 1;
    root = delete_key(root, 8);
    count = 0; inorder(root, out, &count);
    if (count != 4 || out[0] != 1 || out[3] != 10) return 1;
    root = delete_key(root, 1);
    root = delete_key(root, 3);
    count = 0; inorder(root, out, &count);
    if (count != 2 || out[0] != 6 || out[1] != 10) return 1;
    free_tree(root);
    return 0;
}

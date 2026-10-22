#include <stdio.h>

/* 对应 binary_tree_traversals.py:二叉树的前序、中序、后序与层序遍历。 */

typedef struct Node {
    int value;
    struct Node *left;
    struct Node *right;
} Node;

static Node node1, node2, node3, node4, node5;

static void preorder(const Node *node, int out[], int *count) {
    if (node) {
        out[(*count)++] = node->value;
        preorder(node->left, out, count);
        preorder(node->right, out, count);
    }
}

static void inorder(const Node *node, int out[], int *count) {
    if (node) {
        inorder(node->left, out, count);
        out[(*count)++] = node->value;
        inorder(node->right, out, count);
    }
}

static void postorder(const Node *node, int out[], int *count) {
    if (node) {
        postorder(node->left, out, count);
        postorder(node->right, out, count);
        out[(*count)++] = node->value;
    }
}

static void level_order(const Node *root, int out[], int *count) {
    const Node *queue[8]; /* 每个节点至多入队一次,容量取节点数即可 */
    int front = 0, rear = 0;
    if (!root) {
        return;
    }
    queue[rear++] = root;
    while (front < rear) {
        const Node *node = queue[front++];
        out[(*count)++] = node->value;
        if (node->left) {
            queue[rear++] = node->left;
        }
        if (node->right) {
            queue[rear++] = node->right;
        }
    }
}

static void print_line(const char *label, const int out[], int count) {
    printf("%s [", label);
    for (int i = 0; i < count; i++) {
        printf(i == 0 ? "%d" : ", %d", out[i]);
    }
    printf("]\n");
}

int main(void) {
    node1.value = 1; node1.left = &node2; node1.right = &node3;
    node2.value = 2; node2.left = &node4; node2.right = &node5;
    node3.value = 3; node3.left = NULL;   node3.right = NULL;
    node4.value = 4; node4.left = NULL;   node4.right = NULL;
    node5.value = 5; node5.left = NULL;   node5.right = NULL;

    int out[8];
    int count;

    count = 0; preorder(&node1, out, &count);    print_line("前序：", out, count);
    count = 0; inorder(&node1, out, &count);     print_line("中序：", out, count);
    count = 0; postorder(&node1, out, &count);   print_line("后序：", out, count);
    count = 0; level_order(&node1, out, &count); print_line("层序：", out, count);
    return 0;
}

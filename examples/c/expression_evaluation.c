#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* 对应 expression_evaluation.py：后序见数进栈、见运算符弹两个；前序从右往左扫。 */

static int is_operator(const char *token) {
    return strcmp(token, "+") == 0 || strcmp(token, "-") == 0 || strcmp(token, "*") == 0;
}

static int apply(const char *op, int a, int b) {
    if (strcmp(op, "+") == 0) return a + b;
    if (strcmp(op, "-") == 0) return a - b;
    return a * b;
}

static int eval_postfix(char **tokens, int n) {
    int stack[32]; /* 深度上界：n 个 token 至多 n/2 + 1 个操作数同时在线 */
    int top = 0;
    for (int i = 0; i < n; i++) {
        if (is_operator(tokens[i])) {
            int b = stack[--top]; /* 后序：先弹右操作数 */
            int a = stack[--top];
            stack[top++] = apply(tokens[i], a, b);
        } else {
            stack[top++] = atoi(tokens[i]);
        }
    }
    return stack[0];
}

static int eval_prefix(char **tokens, int n) {
    int stack[32];
    int top = 0;
    for (int i = n - 1; i >= 0; i--) {
        if (is_operator(tokens[i])) {
            int a = stack[--top]; /* 前序：先弹左操作数 */
            int b = stack[--top];
            stack[top++] = apply(tokens[i], a, b);
        } else {
            stack[top++] = atoi(tokens[i]);
        }
    }
    return stack[0];
}

int main(void) {
    char *postfix[] = {"3", "4", "2", "*", "+"};
    char *prefix[] = {"+", "3", "*", "4", "2"};

    printf("后序 3 4 2 * + = %d\n", eval_postfix(postfix, 5));
    printf("前序 + 3 * 4 2 = %d\n", eval_prefix(prefix, 5));
    return 0;
}

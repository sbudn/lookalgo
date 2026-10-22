#include <stdio.h>
#include <string.h>

/* 对应 expression_transform.py：运算符栈当中转站，把中序翻译成后序与前序。 */

static int priority(const char *op) {
    if (strcmp(op, "+") == 0) return 1;
    if (strcmp(op, "*") == 0) return 2;
    return 0;
}

/* 中序转后序：数字直接落位，运算符先进栈等候，轮到时再弹出 */
static int to_postfix(char **tokens, int n, char **out) {
    char *ops[n]; /* 栈容量 = token 数：每个 token 至多入栈一次，这个上界是紧的 */
    int top = 0, m = 0;
    for (int i = 0; i < n; i++) {
        char *token = tokens[i];
        if (strcmp(token, "(") == 0) {
            ops[top++] = token;
        } else if (strcmp(token, ")") == 0) {
            while (strcmp(ops[top - 1], "(") != 0) {
                out[m++] = ops[--top];
            }
            top--; /* 弹掉 (，括号本身不进入输出 */
        } else if (priority(token) > 0) {
            while (top > 0 && strcmp(ops[top - 1], "(") != 0
                   && priority(ops[top - 1]) >= priority(token)) {
                out[m++] = ops[--top];
            }
            ops[top++] = token;
        } else {
            out[m++] = token;
        }
    }
    while (top > 0) {
        out[m++] = ops[--top];
    }
    return m;
}

/* 中序转前序：反转 token、交换括号，跑一遍后序转换，结果再反转 */
static int to_prefix(char **tokens, int n, char **out) {
    char *flipped[n];
    char *postfix[n];
    for (int i = 0; i < n; i++) {
        char *token = tokens[n - 1 - i];
        if (strcmp(token, "(") == 0) flipped[i] = ")";
        else if (strcmp(token, ")") == 0) flipped[i] = "(";
        else flipped[i] = token;
    }
    int m = to_postfix(flipped, n, postfix);
    for (int i = 0; i < m; i++) {
        out[i] = postfix[m - 1 - i];
    }
    return m;
}

static void print_tokens(const char *label, char **tokens, int n) {
    printf("%s：", label);
    for (int i = 0; i < n; i++) {
        printf(" %s", tokens[i]);
    }
    printf("\n");
}

int main(void) {
    char *tokens[] = {"(", "3", "+", "(", "4", "*", "2", ")", ")"};
    char *postfix[9], *prefix[9];

    print_tokens("中序", tokens, 9);
    print_tokens("后序", postfix, to_postfix(tokens, 9, postfix));
    print_tokens("前序", prefix, to_prefix(tokens, 9, prefix));
    return 0;
}

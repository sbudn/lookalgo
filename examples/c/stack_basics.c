#include <stdio.h>

/* 对应 stack_basics.py：用数组末尾作为栈顶，弹出前先判空。 */
#define CAP 4

int stack[CAP];
int top = 0; /* 栈顶的下一个空位，0 表示空栈 */

int main(void) {
    int data[3] = {1, 2, 3};
    for (int i = 0; i < 3; i++) {
        stack[top++] = data[i];
        printf("入栈 %d，栈顶 = %d\n", data[i], stack[top - 1]);
    }
    printf("出栈 %d\n", stack[--top]);
    printf("出栈 %d\n", stack[--top]);
    stack[top++] = 4;
    printf("再入栈 4，当前栈（底→顶）：");
    for (int i = 0; i < top; i++) printf(" %d", stack[i]);
    printf("\n弹出前先判空：top=%d（0 表示空栈）\n", top);
    return 0;
}

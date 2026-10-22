#include <stdio.h>

/* 对应 multilang_reading_guide.py：本书多语言约定演示。 */
int main(void) {
    /* 已提供的语言列表：标签栏只显示这里登记的语言 */
    const char *langs[2] = {"PYTHON", "C"};
    int count = 2;

    printf("同一份思想的可用实现：");
    for (int i = 0; i < count; i++) {
        printf("%s", langs[i]);
        /* Python 的 join 替你处理了末尾分隔符，C 要自己判断 */
        if (i < count - 1) {
            printf("、");
        }
    }
    printf("\n约定：只显示已提供的语言，缺语言时不渲染空标签。\n");
    return 0;
}

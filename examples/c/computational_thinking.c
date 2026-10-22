#include <stdio.h>
#include <string.h>

/* 对应 computational_thinking.py：切词、计数、找最大三步统计词频。 */
#define MAX_WORDS 32
#define WORD_LEN 31

int main(void) {
    char text[] = "to be or not to be that is the question";
    char words[MAX_WORDS][WORD_LEN + 1];
    int counts[MAX_WORDS] = {0};
    int distinct = 0;

    /* 步骤 1 切词：strtok 按空格逐个取出单词 */
    char *word = strtok(text, " ");
    while (word != NULL) {
        /* 步骤 2 计数：已有该词就加一，否则登记新条目 */
        int found = -1;
        for (int i = 0; i < distinct; i++) {
            if (strcmp(words[i], word) == 0) {
                found = i;
                break;
            }
        }
        if (found >= 0) {
            counts[found] += 1;
        } else {
            strncpy(words[distinct], word, WORD_LEN);
            words[distinct][WORD_LEN] = '\0';
            counts[distinct] = 1;
            distinct += 1;
        }
        word = strtok(NULL, " ");
    }

    /* 步骤 3 找最大：与 Python 的 max 一致，并列时保留先出现的 */
    int best = 0;
    for (int i = 1; i < distinct; i++) {
        if (counts[i] > counts[best]) {
            best = i;
        }
    }

    printf("不同单词数： %d\n", distinct);
    printf("出现最多的单词： %s %d\n", words[best], counts[best]);
    return 0;
}

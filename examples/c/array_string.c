#include <stdio.h>
#include <stdbool.h>
#include <string.h>

/* 对应 array_string.py：回文判断，两端指针向中间靠拢。 */
bool is_palindrome(const char *s) {
    size_t left = 0;
    size_t right = strlen(s);
    if (right == 0) {
        return true;
    }
    right -= 1;
    while (left < right) {
        if (s[left] != s[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}

int main(void) {
    const char *samples[3] = {"abca", "level", ""};
    for (int i = 0; i < 3; i++) {
        printf("\"%s\" 是回文？%s\n", samples[i], is_palindrome(samples[i]) ? "True" : "False");
    }
    return 0;
}

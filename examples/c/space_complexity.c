#include <assert.h>
#include <stdio.h>
#include <stdlib.h>

static int *copy_values(const int *values, size_t n) {
    if (n == 0) return NULL;
    int *result = malloc(n * sizeof(*result));
    if (!result) exit(EXIT_FAILURE);
    for (size_t i = 0; i < n; i++) result[i] = values[i];
    return result;
}
static int sum_recursive(int n) { return n == 0 ? 0 : n + sum_recursive(n - 1); }
int main(void) {
    int input[] = {3, 1, 4, 2};
    int *output = copy_values(input, 4);
    assert(output != input && output[2] == 4);
    assert(copy_values(NULL, 0) == NULL);
    assert(sum_recursive(3) == 6);
    printf("copy output: %d %d %d %d; recursive sum: %d\n", output[0], output[1], output[2], output[3], sum_recursive(3));
    free(output); /* The caller owns the returned output. */
    return 0;
}

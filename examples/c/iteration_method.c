/* 对应 iteration_method.py
 * 迭代法：牛顿迭代求平方根，误差平方级衰减。
 */
#include <stdio.h>

static double sqrt_iter(double guess, double value) {
  for (int i = 0; i < 20; i++) {
    guess = (guess + value / guess) / 2;   /* 不动点形式 x = (x + a/x) / 2 */
  }
  return guess;
}

static int count_iterations(double value, double tolerance) {
  double guess = 1.0;
  int steps = 0;
  while ((guess * guess - value > tolerance) || (value - guess * guess > tolerance)) {
    guess = (guess + value / guess) / 2;
    steps++;
  }
  return steps;
}

int main(void) {
  printf("sqrt(2) ≈ %.15f\n", sqrt_iter(1.0, 2.0));
  printf("达到 1e-10 精度所需步数： %d\n", count_iterations(2.0, 1e-10));
  return 0;
}

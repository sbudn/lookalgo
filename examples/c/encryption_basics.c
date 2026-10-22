/* 对应 encryption_basics.py
 * 加密入门：XOR 对称加密的可逆性 + RSA 非对称加密的教学演示。
 */
#include <stdio.h>

static int xor_cipher(const char *text, int key, char *out) {
  int i = 0;
  while (text[i] != '\0') {
    out[i] = (char)(text[i] ^ key);
    i++;
  }
  out[i] = '\0';
  return i;
}

/* 模幂：base^exp mod mod。教学规模（n 只有 4 位数）下 long 足够。 */
static long mod_pow(long base, long exp, long mod) {
  long result = 1 % mod;
  base %= mod;
  while (exp > 0) {
    if (exp & 1) {
      result = (result * base) % mod;
    }
    base = (base * base) % mod;
    exp >>= 1;
  }
  return result;
}

int main(void) {
  const char *message = "hello";
  char cipher[64], restored[64];
  int n = xor_cipher(message, 42, cipher);
  xor_cipher(cipher, 42, restored);
  printf("同一密钥可还原： %s\n", (n > 0 && restored[0] == message[0] &&
      restored[1] == message[1] && restored[2] == message[2] &&
      restored[3] == message[3] && restored[4] == message[4]) ? "True" : "False");

  long p = 61, q = 53;
  long mod = p * q;          /* n = 3233 */
  long e = 17, d = 2753;
  long m = 42;
  long c = mod_pow(m, e, mod);
  printf("密文： %ld\n", c);
  printf("解密还原： %s\n", mod_pow(c, d, mod) == m ? "True" : "False");
  return 0;
}

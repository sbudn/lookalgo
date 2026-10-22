/* 对应 digital_signatures.py
 * 数字签名（教学简化）：哈希摘要 + 私钥签名；验证时重算摘要并核对。
 * 真实系统用 RSA/ECDSA，验证只用公钥；此处用简单累加哈希与 XOR 演示骨架。
 */
#include <stdio.h>
#include <string.h>

/* 极简累加哈希：替代 SHA-256，只为演示「摘要固定长度、对改动敏感」 */
static unsigned simple_hash(const char *message) {
  unsigned h = 0;
  for (size_t i = 0; i < strlen(message); i++) {
    h = h * 131u + (unsigned char)message[i];
  }
  return h;
}

typedef struct {
  unsigned digest;
  unsigned signed_value;
} Signature;

static Signature sign(const char *message, unsigned private_key) {
  unsigned digest = simple_hash(message);
  Signature s;
  s.digest = digest;
  s.signed_value = digest ^ private_key;
  return s;
}

static int verify(const char *message, Signature s, unsigned private_key) {
  unsigned digest = simple_hash(message);
  return digest == s.digest && (digest ^ private_key) == s.signed_value;
}

int main(void) {
  unsigned private_key = 0x9D3F;
  Signature pair = sign("转账 100 元", private_key);

  printf("原文验证通过： %s\n", verify("转账 100 元", pair, private_key) ? "True" : "False");
  printf("篡改后验证： %s\n", verify("转账 900 元", pair, private_key) ? "True" : "False");
  return 0;
}

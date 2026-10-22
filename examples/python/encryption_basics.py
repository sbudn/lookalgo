def xor_cipher(text, key):
    return "".join(chr(ord(ch) ^ key) for ch in text)

message = "hello"
cipher = xor_cipher(message, 42)
print("同一密钥可还原：", xor_cipher(cipher, 42) == message)

# RSA 思想：公钥 (e, n) 加密，私钥 (d, n) 解密，(m^e)^d ≡ m (mod n)
p, q = 61, 53
n, phi = p * q, (p - 1) * (q - 1)
e, d = 17, 2753
m = 42
c = pow(m, e, n)
print("密文：", c)
print("解密还原：", pow(c, d, n) == m)

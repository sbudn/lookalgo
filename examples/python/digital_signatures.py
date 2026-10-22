import hashlib

def sign(message, private_key):
    digest = hashlib.sha256(message.encode()).hexdigest()
    return digest, (int(digest[:8], 16) ^ private_key)   # 教学简化：真签名用非对称算法

def verify(message, signature_pair, private_key):
    digest, signed = signature_pair
    return (hashlib.sha256(message.encode()).hexdigest() == digest
            and (int(digest[:8], 16) ^ private_key) == signed)

private_key = 0x9D3F
pair = sign("转账 100 元", private_key)
print("原文验证通过：", verify("转账 100 元", pair, private_key))
print("篡改后验证：", verify("转账 900 元", pair, private_key))

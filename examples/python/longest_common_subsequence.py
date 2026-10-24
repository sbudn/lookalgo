def lcs(a, b):
    n,m=len(a),len(b)
    dp=[[0]*(m+1) for _ in range(n+1)]
    for i in range(1,n+1):
        for j in range(1,m+1):
            dp[i][j]=dp[i-1][j-1]+1 if a[i-1]==b[j-1] else max(dp[i-1][j],dp[i][j-1])
    out=[]
    i,j=n,m
    while i and j:
        if a[i-1]==b[j-1]:
            out.append(a[i-1]);i-=1;j-=1
        elif dp[i-1][j]>=dp[i][j-1]:
            i-=1
        else:
            j-=1
    return ''.join(reversed(out))


def is_subsequence(candidate, text):
    i=0
    for char in text:
        if i<len(candidate) and char==candidate[i]:
            i+=1
    return i==len(candidate)


a,b="ABCBDAB","BDCABA"
answer=lcs(a,b)
assert len(answer)==4 and is_subsequence(answer,a) and is_subsequence(answer,b)
assert lcs("","abc")=="" and lcs("abc","abc")=="abc"
assert lcs("aaaa","aa")=="aa" and lcs("a","b")==""
print("最长公共子序列：",answer,"长度：",len(answer))

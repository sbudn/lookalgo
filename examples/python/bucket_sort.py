import math


def bucket_sort(values, bucket_count=None):
    count = max(1,len(values)) if bucket_count is None else bucket_count
    if count <= 0 or any(not math.isfinite(x) or not 0 <= x < 1 for x in values):
        raise ValueError("positive bucket count and finite values in [0,1) required")
    buckets = [[] for _ in range(count)]
    for x in values:
        buckets[int(count*x)].append(x)
    output = []
    for bucket in buckets:
        for i in range(1,len(bucket)):
            current,j=bucket[i],i-1
            while j>=0 and bucket[j]>current:
                bucket[j+1]=bucket[j]
                j-=1
            bucket[j+1]=current
        output.extend(bucket)
    return output


data=[0.78,0.17,0.39,0.26,0.72,0.94]
assert bucket_sort(data,4) == sorted(data)
assert bucket_sort([])==[]
assert bucket_sort([0.01,0.03,0.02],1)==[0.01,0.02,0.03]
assert bucket_sort([0.5,0.5,0])==[0,0.5,0.5]
for invalid in (-0.1,1.0,math.nan,math.inf):
    try:
        bucket_sort([invalid])
        raise AssertionError("invalid value accepted")
    except ValueError:
        pass
print("桶排序：",bucket_sort(data,4))

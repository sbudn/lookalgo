"""真实文件分块排序和有界扇入归并；输出以外的临时文件自动清理。"""
import heapq
from contextlib import ExitStack
from pathlib import Path
from tempfile import TemporaryDirectory

def read_numbers(path):
    with open(path,encoding='utf-8') as stream:
        for line in stream:
            yield int(line)  # 一行一个整数；坏记录抛 ValueError

def external_sort(input_path,output_path,chunk_size=1024,fan_in=8):
    if chunk_size<1 or fan_in<2:raise ValueError('positive chunk and fan_in >= 2 required')
    if Path(input_path).resolve()==Path(output_path).resolve():raise ValueError('use different input/output paths')
    with TemporaryDirectory(prefix='lesson-runs-') as directory:
        runs=[];chunk=[];serial=0
        def save_chunk():
            nonlocal serial
            path=Path(directory)/f'run-{serial}.txt';serial+=1
            with path.open('w',encoding='utf-8') as out:
                for value in sorted(chunk):out.write(f'{value}\n')
            runs.append(path);chunk.clear()
        for value in read_numbers(input_path):
            chunk.append(value)
            if len(chunk)==chunk_size:save_chunk()
        if chunk:save_chunk()
        while len(runs)>1:
            next_runs=[]
            for start in range(0,len(runs),fan_in):
                group=runs[start:start+fan_in]
                target=Path(directory)/f'run-{serial}.txt';serial+=1
                with ExitStack() as stack:
                    streams=[stack.enter_context(p.open(encoding='utf-8')) for p in group]
                    out=stack.enter_context(target.open('w',encoding='utf-8'))
                    for value in heapq.merge(*(map(int,s) for s in streams)):out.write(f'{value}\n')
                for path in group:path.unlink()
                next_runs.append(target)
            runs=next_runs
        with open(output_path,'w',encoding='utf-8') as out:
            if runs:
                for value in read_numbers(runs[0]):out.write(f'{value}\n')

if __name__=='__main__':
    with TemporaryDirectory(prefix='external-demo-') as directory:
        source=Path(directory)/'input.txt';target=Path(directory)/'sorted.txt'
        values=[9,1,5,-2,9,3,0,8,4,7,6,2]
        source.write_text(''.join(f'{x}\n' for x in values),encoding='utf-8')
        external_sort(source,target,chunk_size=3,fan_in=2)
        answer=list(read_numbers(target));assert answer==sorted(values);print(answer)

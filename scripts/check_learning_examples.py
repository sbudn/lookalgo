"""Independent oracles and structural invariants for the expanded curriculum."""
from pathlib import Path
import argparse,bisect,contextlib,io,itertools,json,random,runpy,shutil,subprocess,sys

ROOT=Path(__file__).resolve().parent.parent
NEW=['space-complexity','data-structure-basics','algorithm-correctness','graph-representations','two-pointers','sliding-window','prefix-sums','difference-array','binary-search-boundaries','counting-sort','bucket-sort','string-matching-basics','kmp','union-find','dp-grid','knapsack-01','longest-common-subsequence','astar-search','bellman-ford','trie','red-black-tree','b-tree','bplus-tree']
DEEP=['binary-search-tree','balanced-tree','expression-evaluation','graph-bfs','dijkstra-shortest-path','floyd-astar','kruskal-mst','deque','collision-open-addressing','greedy-basics','external-sort']

def load(slug):
    with contextlib.redirect_stdout(io.StringIO()):
        return runpy.run_path(str(ROOT/'examples/python'/(slug.replace('-','_')+'.py')))

def verify_python():
    rng=random.Random(96)
    m={slug:load(slug) for slug in NEW}
    words=[''.join(p) for size in range(6) for p in itertools.product('ab',repeat=size)]
    for text in words:
        for pattern in words[:31]:
            expected=[i for i in range(len(text)+1) if text.startswith(pattern,i)]
            assert m['kmp']['kmp_find_all'](text,pattern)==expected
            assert m['string-matching-basics']['naive_find_all'](text,pattern)==expected
    for _ in range(100):
        a=[rng.randrange(-10,11) for _ in range(rng.randrange(12))]
        sorted_a=sorted(a)
        for target in range(-12,13):
            assert m['binary-search-boundaries']['lower_bound'](sorted_a,target)==bisect.bisect_left(sorted_a,target)
            assert m['binary-search-boundaries']['upper_bound'](sorted_a,target)==bisect.bisect_right(sorted_a,target)
        records=[(v,i) for i,v in enumerate(a)]
        assert m['counting-sort']['counting_sort'](records)==sorted(records,key=lambda x:x[0])
        floats=[rng.random() for _ in a]
        assert m['bucket-sort']['bucket_sort'](floats)==sorted(floats)
        p=m['prefix-sums']['build_prefix'](a)
        for l in range(len(a)+1):
            for r in range(l,len(a)+1):
                assert m['prefix-sums']['range_sum'](p,l,r)==sum(a[l:r])
        direct=a[:];updates=[]
        for _ in range(8):
            l=rng.randrange(len(a)+1);r=rng.randrange(l,len(a)+1);v=rng.randrange(-5,6)
            updates.append((l,r,v))
            for i in range(l,r):direct[i]+=v
        assert m['difference-array']['range_additions'](a,updates)==direct
        positive=[abs(v)+1 for v in a]
        if positive:
            k=rng.randint(1,len(a))
            assert m['sliding-window']['max_fixed_sum'](positive,k)==max(sum(positive[i:i+k]) for i in range(len(a)-k+1))
        target=rng.randint(1,30)
        lengths=[r-l for l in range(len(a)) for r in range(l+1,len(a)+1) if sum(positive[l:r])>=target]
        assert m['sliding-window']['min_positive_window'](positive,target)==min(lengths,default=0)
        n=rng.randrange(8);weights=[rng.randint(1,5) for _ in range(n)];values=[rng.randrange(10) for _ in range(n)];cap=rng.randrange(15)
        expected=max(sum(values[i] for i in range(n) if mask>>i&1) for mask in range(1<<n) if sum(weights[i] for i in range(n) if mask>>i&1)<=cap)
        assert m['knapsack-01']['knapsack'](weights,values,cap)==expected
        x=rng.choice(words[:31]);y=rng.choice(words[:31]);answer=m['longest-common-subsequence']['lcs'](x,y)
        candidates=[''.join(x[i] for i in range(len(x)) if mask>>i&1) for mask in range(1<<len(x))]
        best=max(len(s) for s in candidates if m['longest-common-subsequence']['is_subsequence'](s,y))
        assert len(answer)==best and m['longest-common-subsequence']['is_subsequence'](answer,x) and m['longest-common-subsequence']['is_subsequence'](answer,y)
    for _ in range(12):
        keys=list(range(100));rng.shuffle(keys)
        rb=None;bt=m['b-tree']['BTree'](rng.choice([2,3,4]));bp=m['bplus-tree']['BPlusTree']()
        seen=set()
        for key in keys:
            seen.add(key);rb=m['red-black-tree']['insert'](rb,key);bt.insert(key);bp.insert(key,key*10)
            m['red-black-tree']['validate'](rb);bt.validate();bp.validate()
            assert m['red-black-tree']['inorder'](rb)==bt.inorder()==sorted(seen)
        for _ in range(20):
            lo=rng.randrange(101);hi=rng.randrange(lo,101)
            assert bp.range_items(lo,hi)==[(i,i*10) for i in range(lo,hi)]
    uf=m['union-find']['UnionFind'](20);groups=[{i} for i in range(20)]
    for _ in range(100):
        a,b=rng.randrange(20),rng.randrange(20);ga=next(g for g in groups if a in g);gb=next(g for g in groups if b in g)
        assert uf.union(a,b)==(ga is not gb)
        if ga is not gb:ga.update(gb);groups.remove(gb)
        assert uf.components==len(groups)
        for x in range(20):assert uf.connected(a,x)==(x in ga)
    for _ in range(30):
        graph={i:{} for i in range(6)}
        for i in graph:
            for j in graph:
                if i!=j and rng.random()<0.2:graph[i][j]=rng.randrange(6)
        edges=[(u,v,w) for u in graph for v,w in graph[u].items()]
        distances,_=m['bellman-ford']['bellman_ford'](graph,edges,0)
        for goal in graph:
            distance,path=m['astar-search']['astar'](graph,0,goal,lambda _:0)
            assert distance==distances[goal]
            if path:assert path[0]==0 and path[-1]==goal and sum(graph[u][v] for u,v in zip(path,path[1:]))==distance
    print('Python learning checks passed: exhaustive strings, brute-force DP, interval oracles, graph distances and tree invariants.')

def verify_c():
    compiler=next((shutil.which(c) for c in ['gcc','clang','cc'] if shutil.which(c)),None)
    if not compiler:raise RuntimeError('A C compiler is required for the expanded lesson checks.')
    output=(ROOT/'artifacts/learning-review/bin').resolve();assert output.is_relative_to(ROOT.resolve());output.mkdir(parents=True,exist_ok=True)
    for slug in NEW+DEEP:
        source=ROOT/'examples/c'/(slug.replace('-','_')+'.c');binary=output/(slug+'.exe')
        for args in [[compiler,'-std=c99','-O1',str(source),'-o',str(binary),'-lm'],[str(binary)]]:
            result=subprocess.run(args,cwd=ROOT,capture_output=True,timeout=30)
            if result.returncode:
                raise RuntimeError(f'{slug}: '+(result.stderr+result.stdout).decode('utf-8',errors='replace'))
    print(f'C learning checks passed: {len(NEW+DEEP)} examples compiled and executed.')

def verify_existing():
    from tempfile import TemporaryDirectory
    from collections import Counter
    rng=random.Random(73)
    m={slug:load(slug) for slug in DEEP}
    bst=m['binary-search-tree'];avl=m['balanced-tree'];a=b=None;counts=Counter();keys=set()
    for _ in range(600):
        key=rng.randrange(45)
        if rng.random()<.6:
            a=bst['insert'](a,key);counts[key]+=1;b=avl['insert'](b,key);keys.add(key)
        else:
            a=bst['delete'](a,key);counts[key]=max(0,counts[key]-1);b=avl['delete'](b,key);keys.discard(key)
        actual=[];bst['inorder'](a,actual)
        assert actual==sorted(counts.elements())
        assert avl['inorder'](b,[])==sorted(keys);avl['validate'](b)
        assert (bst['search'](a,key) is not None)==(counts[key]>0)
    expr=m['expression-evaluation']
    for _ in range(100):
        a,b,c=[rng.randrange(20) for _ in range(3)]
        assert expr['eval_infix'](f'({a}+{b})*{c}')==expr['eval_postfix']([str(a),str(b),'+',str(c),'*'])==expr['eval_prefix'](['*','+',str(a),str(b),str(c)])==(a+b)*c
    table=m['collision-open-addressing']['LinearMap'](2);oracle={}
    for _ in range(1500):
        key=rng.randrange(-50,51)
        if rng.random()<.65:
            value=rng.randrange(1000);table.put(key,value);oracle[key]=value
        else:
            assert table.delete(key)==(key in oracle);oracle.pop(key,None)
        assert table.size==len(oracle)
        for k,v in oracle.items():assert table.get(k)==v
        missing=1001
        try:table.get(missing);raise AssertionError('missing key accepted')
        except KeyError:pass
    for _ in range(80):
        values=[rng.randrange(-5,6) for _ in range(rng.randrange(1,20))];k=rng.randint(1,len(values))
        assert m['deque']['sliding_max'](values,k)==[max(values[i:i+k]) for i in range(len(values)-k+1)]
        activities=[]
        for _ in range(rng.randrange(9)):
            start=rng.randrange(-3,12);activities.append((start,start+rng.randrange(1,6)))
        best=0
        for mask in range(1<<len(activities)):
            chosen=sorted(activities[i] for i in range(len(activities)) if mask>>i&1)
            if all(left[1]<=right[0] for left,right in zip(chosen,chosen[1:])):best=max(best,len(chosen))
        assert len(m['greedy-basics']['select_activities'](activities))==best
        graph={i:{} for i in range(6)}
        for u in graph:
            for v in graph:
                if u!=v and rng.random()<.25:graph[u][v]=rng.randrange(7)
        dist,nxt=m['floyd-astar']['floyd_warshall'](graph)
        for start in graph:
            dij,parent=m['dijkstra-shortest-path']['dijkstra'](graph,start)
            assert dij==dist[start]
            unweighted={u:list(edges) for u,edges in graph.items()}
            _,bfsdist=m['graph-bfs']['bfs_with_distances'](unweighted,start)
            for goal in graph:
                for path in [m['floyd-astar']['restore_path'](nxt,start,goal),m['dijkstra-shortest-path']['restore_path'](parent,start,goal)]:
                    assert bool(path)==(dij[goal]!=float('inf'))
                    if path:assert path[0]==start and path[-1]==goal and sum(graph[u][v] for u,v in zip(path,path[1:]))==dij[goal]
                path=m['graph-bfs']['shortest_path'](unweighted,start,goal)
                assert bool(path)==(goal in bfsdist)
                if path:assert len(path)-1==bfsdist[goal]
    temp=ROOT/'artifacts/learning-review';temp.mkdir(parents=True,exist_ok=True)
    with TemporaryDirectory(dir=temp) as directory:
        source=Path(directory)/'input.txt';target=Path(directory)/'output.txt'
        for n in [0,1,2,3,9,16,57,100]:
            values=[rng.randrange(-10,11) for _ in range(n)]
            source.write_text(''.join(f'{v}\n' for v in values),encoding='utf-8')
            for chunk in [1,3,8]:
                for fan in [2,3,8]:
                    m['external-sort']['external_sort'](source,target,chunk,fan)
                    assert list(m['external-sort']['read_numbers'](target))==sorted(values)
    print('Existing example checks passed: randomized tree/map operations, expression semantics, graph paths, brute-force activity selection and streaming file sorting.')

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--python-only',action='store_true');options=parser.parse_args()
    verify_python()
    verify_existing()
    if not options.python_only:verify_c()

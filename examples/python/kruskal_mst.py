def find(parent,x):
    while parent[x]!=x:
        parent[x]=parent[parent[x]];x=parent[x]
    return x

def kruskal(vertices,edges):
    vertices=list(vertices);parent={v:v for v in vertices};size={v:1 for v in vertices};mst=[]
    for a,b,w in sorted(edges,key=lambda e:e[2]):
        ra,rb=find(parent,a),find(parent,b)
        if ra==rb:continue
        if size[ra]<size[rb]:ra,rb=rb,ra
        parent[rb]=ra;size[ra]+=size[rb];mst.append((a,b,w))
    return mst,len(mst)==max(0,len(vertices)-1)

edges=[("A","B",1),("B","C",2),("A","C",3),("C","D",4)]
mst,connected=kruskal("ABCD",edges)
assert connected and sum(w for _,_,w in mst)==7
assert not kruskal("ABCD",edges[:1])[1]
assert kruskal([],[])==([],True)
print("Kruskal 选边：",mst)
print("总权值：",sum(w for _,_,w in mst))

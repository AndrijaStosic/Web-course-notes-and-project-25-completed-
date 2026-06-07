# # n = int(input())
# # brojac=0



# # for i in range(1,n+1):
# #     if n % i == 0:
# #         brojac+=1
# # if brojac == 2:
# #     print("da be")
# # else:
# #     print("ne")
# def prost_broj(n):
#     brojac = 0
#     for i in range(1,n+1):
#         if n % i == 0:
#             brojac+=1
#     if brojac == 2:
#         return True
#     else:
#         return False
    
# def najveci_prost(n):
#     for i in range(n,1,-1):
#         if(prost_broj(i)):
#             return i;


# n = int(input())
# lista = [2,4]



# for i in range(1,n):
#     dodaj_broj = lista[i] + najveci_prost(lista[i-1])
#     lista.append(dodaj_broj)


# print(lista[n-1])
# # print(najveci_prost(2))



# # n = int(input()) # 2

# # brojac = 0

# # lista=[2]
# # lista_prostih_brojava = []


# # for i in range(1,n+1):
# #     prosli_broj = lista[i-1]
# #     for j in range(2,prosli_broj):
# #         if i % j == 0:
# #             brojac +=1
# #     if brojac == 2:
# #         lista_prostih_brojava.append(i)
# #     broj_za_listu = prosli_broj + max(lista_prostih_brojava)
# #     for elemenat in lista_prostih_brojava:
# #         elemenat.remove(lista_prostih_brojava)
# #     broj_za_listu.append(lista)





# n = int(input())

# setic = set(map(int, input().split()))

# nova_lista = set(range(n+1))

# print(*(nova_lista - setic))


# n = int(input())
# lista = list(map(str, input().split()))
# nova_lista =[]
# najveci_broj = lista[0]







# for j in range(n):
#     najveci_broj = '-1';
#     for i in range(len(lista)):
#         if lista[i][0] > najveci_broj and lista[i] not in nova_lista:
#             najveci_broj = lista[i]

#     nova_lista.append(najveci_broj)
        




# print("".join([i for i in nova_lista]))


# broj = int(input())
# nov_broj = str(broj)
# lista = []


# for i in range(len(nov_broj)):
#     slovo = nov_broj[i]
#     lista.append(int(slovo))

# print(sum(lista))









# def func(n) -> int:
#     """Funkcija koja racuna zbir cifara datog broja n"""
#     nov_broj=str(n)
#     lista = []

#     for i in range(len(nov_broj)):
#         slovo = nov_broj[i]
#         lista.append(int(slovo))

#     return sum(lista)


# print(func(374))



# a = int(input())
# lista=[]

# while a > 0:
#     cifra = a % 10
#     a//=10
#     lista.append(cifra)
    

# print(sum(lista))




#napisi program koji ucitava jednu rec maximalne duzine 17 znakova i ispisuje:
# tu rec, rec bez prvog znaka trece s





lista = [2,1,5,0,6,3,4]

for i in range(len(lista)-1):
    for j in range(i+1,len(lista)):
        if lista[j] > lista[i]:
            c = 0
            c = lista[j]
            lista[j] = lista[i]
            lista[i] = c

print(lista)






















































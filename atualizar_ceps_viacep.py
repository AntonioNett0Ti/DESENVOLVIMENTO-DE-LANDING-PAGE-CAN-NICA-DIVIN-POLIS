import json
import urllib.request
import urllib.parse

TERMOS = ["Avenida", "Rua", "Praca", "Alameda", "Travessa"]
registros = {}

for termo in TERMOS:
    url = f"https://viacep.com.br/ws/MG/Divinopolis/{urllib.parse.quote(termo)}/json/"
    req = urllib.request.Request(url, headers={"User-Agent": "UEMG-SI-Bot/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        dados = json.loads(resp.read().decode("utf-8"))
        for item in dados:
            if item.get("cep"):
                registros[item["cep"]] = item

lista_final = sorted(registros.values(), key=lambda x: x.get("logradouro", ""))
with open("data/ceps.json", "w", encoding="utf-8") as f:
    json.dump(lista_final, f, ensure_ascii=False, indent=2)

print(f"Atualizado com sucesso: {len(lista_final)} registros salvos em data/ceps.json")

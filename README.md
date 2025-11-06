## Projeto de certificação 1 - DEVstart CE - Pontuação dos atletas

# 🏆 notas-atletas: Cálculo de Média em Competição

## 📝 Resumo

Este projeto, desenvolvido em JavaScript, calcula a média de notas de atletas de ginástica artística em uma competição. A principal regra de avaliação implementada é o **descarte automático da maior e da menor nota** entre as cinco atribuídas pelos jurados, utilizando apenas as três notas centrais para o cálculo da média final.

## ✨ Como o Código Funciona

O script `notas-atletas.js` realiza o processamento em lote dos dados de atletas:

1. **Ordenação:** As cinco notas de cada atleta são ordenadas.

2. **Filtragem:** A nota mais baixa (primeira) e a nota mais alta (última) são ignoradas.

3. **Cálculo:** A média é calculada apenas com as três notas restantes, garantindo um resultado mais justo e equilibrado.

4. **Saída:** O nome do atleta, a lista completa de notas e a `Média Válida` calculada são exibidos no console.

## 📥 Como Baixar e Configurar para Teste Local

Siga estas instruções para obter o código e prepará-lo para execução na sua máquina.

### Opção 1: Clonar o Repositório (Recomendado)

Se você tem o Git instalado, esta é a forma mais rápida de obter o projeto.

1.  **Clonar:** Abra seu terminal e use o comando `git clone`:

    ```bash
    git clone https://github.com/eugeniobr25/notas-atletas.git
    ```

2.  **Resultado:** O comando criará automaticamente a pasta `notas-atletas` no local onde você o executou (por exemplo, dentro da sua Área de Trabalho).

### Opção 2: Download do ZIP

1.  **Baixar:** No GitHub, vá até a página do seu repositório. Clique no botão **Code** (Código) e escolha a opção **Download ZIP** (Baixar ZIP).

2.  **Extrair:**
    * Extraia o conteúdo do arquivo ZIP.
  

## 🚀 Como Executar

Para testar o código localmente, você precisa ter o **[Node.js](https://nodejs.org/pt)** instalado em sua máquina.

### 1. Navegue até o diretório onde o arquivo `notas-atletas.js` está salvo.

### 2. Abrir o Terminal/Prompt de Comando
  - No Windows (Recomendado):
    - Pressione a tecla Windows + R.
    - Digite cmd e pressione Enter. (Isso abrirá o Prompt de Comando).

  - No Mac/Linux:
    - Use o atalho Command + Espaço e digite "Terminal", ou encontre-o na pasta de Aplicativos.

Você precisa dizer ao seu computador onde encontrar o arquivo notas-atletas.js.

Comando de navegação:
```bash
cd "C:\Users\..."
```
(Substitua "..." pelo caminho ate o arquivo notas-atletas.js).

Ou, se estiver em Mac/Linux:
```bash
cd ~/...
```
(Substitua "..." pelo caminho ate o arquivo notas-atletas.js).


- Dica:
Se você usa Windows e o cmd te confunde
  - Abra o Explorador de Arquivos e navegue até a pasta notas-atletas na sua Área de Trabalho.
  - Clique na barra de endereços no topo (onde mostra o caminho completo).
  - Apague o caminho e digite cmd. Aperte Enter. Isso abrirá o Prompt de Comando diretamente na pasta do seu projeto.


### 3. Execute o script no terminal usando o comando:

```bash
node notas-atletas.js
```
📋 Saída Esperada
O resultado será impresso no console com o nome do atleta, as cinco notas originais e a média calculada com o descarte da maior e menor nota, seguindo o padrão abaixo:

```bash
Atleta: Cesar Abascal
Notas Obtidas: 10,9.34,8.42,10,7.88
Média Válida: 9,253333

Atleta: Fernando Puntel
Notas Obtidas: 8,10,10,7,9.33
Média Válida: 9,110000

Atleta: Daiane Jelinsky
Notas Obtidas: 7,10,9.5,9.5,8
Média Válida: 9,000000

Atleta: Bruno Castro
Notas Obtidas: 10,10,10,9,9.5
Média Válida: 9,833333
```
Desenvolvido por: [Eugenio Brilhante](https://github.com/eugeniobr25)

# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário. 

## Usuários

| Tipo de Usuário   | Descrição | Responsabilidades |
|------------------|-----------|------------------|
| **Administrador** | Gerencia a aplicação. | Gerenciar produtos/estoque/vendas e visualizar os relatórios. |
| **Cliente** | Usa a aplicação para visualizar produtos do catálogo. | Visualizar catálogo de produtos. |


## Arquitetura e Tecnologias

Neste projeto utilizaremos tecnologias baseadas na linguagem de promogração Javascript. Para a interface web utilizaremos o React.js para construir os elementos que irão compor as páginas. Para o servidor da aplicação, utilizaremos o Node.js e o Express para construção das APIs, requisições ao banco de dados e implementação das lógicas necessárias para o nosso sistema, vide imagem abaixo.
<img src="./img/projeto.png" alt="Imagem da arquitetura">

## Project Model Canvas

<img src="./img/PMC EgitoCell.png" alt="Imagem do Project Model Canvas">

## Requisitos  

As tabelas a seguir apresentam os requisitos funcionais e não funcionais do sistema de gestão financeira e catálogo de produtos da Egito Cell.  

Para determinar a prioridade dos requisitos, será aplicada uma técnica de priorização, como MoSCoW (Must Have, Should Have, Could Have, Won't Have), e os critérios de aplicação serão detalhados na documentação do projeto.  

Para mais informações, consulte os microfundamentos **Fundamentos de Engenharia de Software** e **Engenharia de Requisitos de Software**.  

### Requisitos Funcionais  

| ID     | Descrição do Requisito                                         | Prioridade |
|--------|-----------------------------------------------------------------|------------|
| RF-001 | Permitir que o dono da loja tenha uma conta administrativa     | ALTA       |
| RF-002 | Permitir que o dono da loja consiga fazer o login no sistema como admistrador     | ALTA       |
| RF-003 | Permitir que o dono da loja cadastre novos produtos no catálogo | ALTA       |
| RF-004 | Permitir que o dono da loja edite informações dos produtos      | ALTA       |
| RF-005 | Permitir que o dono da loja remova produtos do catálogo         | ALTA       |
| RF-006 | Exibir a lista de produtos cadastrados       | ALTA       |
| RF-007 | Filtrar a lista de produtos cadastrados em categorias        | ALTA       |
| RF-008| Permitir que o dono da loja registre uma venda                 | ALTA       |
| RF-009 | Permitir que o dono da loja visualize o histórico de vendas    | MÉDIA      |
| RF-010 | Gerar um relatório de faturamento com base nas vendas registradas | MÉDIA      |
| RF-011 | Permitir que o dono da loja cadastre novas categorias | MÉDIA      |

### Requisitos Não Funcionais  

| ID      | Descrição do Requisito                                       | Prioridade |
|---------|---------------------------------------------------------------|------------|
| RNF-001 | O sistema deve ser responsivo para rodar em dispositivos móveis e web | ALTA       |
| RNF-002 | O tempo de resposta para exibição do catálogo não deve exceder 5 segundos | MÉDIA      |
| RNF-003 | O sistema deve armazenar todos os dados sensíveis de forma segura, utilizando a estratégia de hasheamento de dados, a partir da biblioteca bcrypt | MÉDIA      |
| RNF-004 | O sistema deve garantir a segurança da conta do dono da loja, exigindo autenticação por credenciais válidas e token de acesso válido, de expiração configurável (gerados a partir da biblioteca jsonwebtoken) para acesso à área de administração | ALTA |
| RNF-005 | Apenas usuários autenticados com conta administrativa e token de acesso válido podem acessar funções de cadastro, edição e remoção de produtos | ALTA |
| RNF-006 | O sistema deve garantir que todos os dados sensíveis devem ser armazenados com criptografia | ALTA |
| RNF-007 | O sistema deve garantir que a coleta e processamento de dados pessoais devem estar em conformidade com a LGPD/GDPR | ALTA |

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |


## Diagrama de Caso de Uso

<img src="./img/Diagrama de Casos de Uso.png" alt="Imagem do Diagrama de Casos de Uso">


## Projeto da Base de Dados

<img src="./img/modelo-dados.png" alt="Modelo de dados">

Este documento descreve a estrutura e o esquema do banco de dados não relacional utilizado pelo projeto, baseado em MongoDB. O MongoDB é um banco de dados NoSQL que armazena dados em documentos JSON (ou BSON internamente), permitindo uma estrutura flexível e escalável para armazenar e consultar informações.

## Esquema do Banco de Dados

### Coleção: admin

Armazena as informações dos administradores do sistema.

Estrutura do Documento

```json
{
    "_id": "ObjectId('5f7e1bbf9b2a4f1a9c38b9a1')",
    "nome": "Administrador",
    "email": "admin@example.com",
    "senha": "hash_da_senha"
}
```

#### Descrição dos Campos

> - _id: Identificador único do administrador, gerado automaticamente pelo MongoDB.
> - nome: Nome completo do administrador.
> - email: Endereço de email único do administrador.
> - senha: Hash da senha do administrador.

### Coleção: produto

Armazena as informações dos produtos disponíveis para venda.

Estrutura do Documento

```json
{
    "_id": "ObjectId('5f7e1ccf9b2a4f1a9c38b9a2')",
    "nome": "Notebook Gamer",
    "preco": 4500.00,
    "imagensUrl": [
        "https://example.com/imagem1.jpg",
        "https://example.com/imagem2.jpg"
    ],
    "descricao": "Notebook de alta performance com placa de vídeo dedicada.",
    "estoque": 10,
    "valorOriginal": 5000.00
}
```

#### Descrição dos Campos

> - _id: Identificador único do produto, gerado automaticamente pelo MongoDB.
> - nome: Nome do produto.
> - preco: Preço atual do produto.
> - imagensUrl: Lista de URLs das imagens do produto. Pode conter mais de uma imagem.
> - descricao: Descrição detalhada do produto.
> - estoque: Quantidade disponível em estoque.
> - valorOriginal: Valor original do produto antes de descontos ou promoções.

### Coleção: faturamento

Armazena as informações das vendas realizadas no sistema.

Estrutura do Documento

```json
{
    "_id": "ObjectId('5f7e1ccf9b2a4f1a9c38b9a3')",
    "produtos": [
        {
            "produtoId": "ObjectId('5f7e1ccf9b2a4f1a9c38b9a2')",
            "estoque": 2,
            "nome": "Ipad segunda geração",
            "ValorOriginal": 4500.00
        },
        {
            "produtoId": "ObjectId('5f7e1bbf9b2a4f1a9c38b9a4')",
            "estoque": 1,
            "nome": "Iphone 11",
            "ValorOriginal": 2500.00
        }
    ],
    "valorTotal": 11500.00,
}
```

#### Descrição dos Campos

> - _id: Identificador único da venda, gerado automaticamente pelo MongoDB.
> - produtos: Lista de produtos incluídos na venda. Cada item contém:
> - nome: Nome do produto.
> - produtoId: Referência ao identificador do produto vendido.
> - estoque: Quantidade de unidades vendidas.
> - valorOriginal: Preço do produto no momento da venda.
> - valorTotal: Valor total da venda, calculado com base nos produtos vendidos.

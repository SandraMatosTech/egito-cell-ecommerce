# Planos de Testes de Software

Apresente os casos de testes utilizados na realização da verificação e validação da aplicação. Escolha cenários de testes que demonstrem os requisitos sendo satisfeitos bem como o tratamento de erros (robustez da aplicação).

### Tipo de Teste
- **Sucesso**: Tem o objetivo de verificar se as funcionalidades funcionam corretamente.
- **Insucesso**: Tem o objetivo de verificar se o sistema trata erros de maneira correta.

#### Casos de teste de sucesso
<table>
  <tr>
    <th colspan="2" width="1000">CT-001<br>Login com credenciais válidas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se um usuário pode fazer login com sucesso utilizando credenciais válidas.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-002: O funcionário deve conseguir logar no website</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Inserir o Email válido.<br>
      3. Inserir a senha válida.<br>
      4. Clicar no botão "Entrar".
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Email: </strong>mthguimaraesbr@gmail.com<br>
      - <strong>Senha: </strong>123teste<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve redirecionar o usuário para a página inicial do website após o login bem-sucedido.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-002<br>Cadastrar novos produtos no catálogo</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível que o dono da loja cadastre novos produtos no catálogo.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Sandra Matos</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-003: Permitir que o dono da loja cadastre novos produtos no catálogo</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "adicionar produto"<br>
      4. Preencher as informações.
      5. Clicar em "salvar"
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome do produto: </strong>Fone de ouvido Gaga<br>
      - <strong>Preço: </strong>200<br>
      - <strong>Código: </strong>2874<br>
      - <strong>Upload da imagem: </strong>https://http2.mlstatic.com/D_NQ_NP_859748-MLB69334799024_052023-O.webp<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve redirecionar o usuário para a página inicial do website com o novo produto adicionado presente.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-003<br>Editar informações dos produtos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível que o dono da loja edite informações dos produtos.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-004: Permitir que o dono da loja edite informações dos produtos.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "editar produto"<br>
      4. Preencher as informações.
      5. Clicar em "salvar"
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome do produto: </strong>Iphone 16 512GB rosa<br>
      - <strong>Preço: </strong>7000<br>
      - <strong>Código: </strong>2874<br>
      - <strong>Upload da imagem: </strong>https://m.media-amazon.com/images/I/511gwck8Z6L._AC_SL1000_.jpg<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve redirecionar o usuário para a página inicial do website com as novas informações do produto presentes.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-004<br>Remover produto</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível que o dono da loja remova os produtos do catálogo.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-005: Permitir que o dono da loja remova produtos do catálogo.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "remover produto"<br>
      4. Clicar em "confirmar"
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome do produto: </strong>Iphone 16 512GB rosa<br>
      - <strong>Preço: </strong>7000<br>
      - <strong>Código: </strong>2874<br>
      - <strong>Upload da imagem: </strong>https://m.media-amazon.com/images/I/511gwck8Z6L._AC_SL1000_.jpg<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve redirecionar o usuário para a página inicial do website sem o produto com as informações dos dados de teste presentes.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-005<br>Exibir a lista de produtos cadastrados</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível exibir a lista de produtos cadastrados.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Julia Berto Rosa</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-006: Exibir a lista de produtos cadastrados.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Link do website: </strong>A definir<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir os produtos cadastrados pelo dono da EgitoCell.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-006<br>Filtrar a lista de produtos cadastrados</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível filtrar a lista de produtos cadastrados.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-007: Filtrar a lista de produtos cadastrados em categorias.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Selecionar categoria.<br>
      3. Verificar se categoria corresponde aos produtos filtrados.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Link do website: </strong>A definir<br>
      - <strong>Categoria: </strong>Smartphone<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir os produtos relacionados a categoria escolhida.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-007<br>Registrar uma venda</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível que o dono da loja registre uma venda.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-008: Permitir que o dono da loja registre uma venda.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "estoque".<br>
      4. Preencher os campos do estoque.<br>
      4. Clicar em "salvar".<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Produto/Peça: </strong>Iphone 16 rosa 512GB<br>
      - <strong>Quantidade: </strong>2<br>
      - <strong>Preço de custo: </strong>6000<br>
      - <strong>Preço de venda: </strong>7000<br>
      - <strong>Entrada/saída: </strong>1<br>
      - <strong>Total em estoque: </strong>5<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir a tela de estoque de acordo com as informações preenchidas.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-008<br>Visualizar histórico de venda</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível que o dono da loja visualize o histórico de vendas.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-009: Permitir que o dono da loja visualize o histórico de vendas.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "faturamento".<br>
      4. Visualizar se as informações estão de acordo com o caso de teste CT-007.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Produto/Peça: </strong>Iphone 16 rosa 512GB<br>
      - <strong>Quantidade: </strong>2<br>
      - <strong>Preço de custo: </strong>6000<br>
      - <strong>Preço de venda: </strong>7000<br>
      - <strong>Entrada/saída: </strong>1<br>
      - <strong>Total em estoque: </strong>5<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir a tela de faturamento de acordo com as informações preenchidas.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-009<br>Gerar um relatório de faturamento</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível gerar um relatório de faturamento com base nas vendas registradas.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-010: Gerar um relatório de faturamento com base nas vendas registradas.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "faturamento".<br>
      4. Preencher o período de consulta.<br>
      5. Clicar em "gerar relatório".<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Data inicio: </strong>06/04/2025<br>
      - <strong>Data final: </strong>06/09/2025<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir a tela de faturamento de acordo com as informações preenchidas.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-010<br>Cadastrar nova categoria</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível adicionar uma nova categoria.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Sandra Matos</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-011:  Permitir que o dono da loja cadastre novas categorias.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "Categorias".<br>
      4. Preencher o input com o nome da nova categoria.<br>
      5. Clicar em "criar".<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome da categoria: </strong>Estojo<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir a nova categoria preenchida ao lado</td>
  </tr>
</table>


#### Casos de Teste de Insucesso
<table>
  <tr>
    <th colspan="2" width="1000">CT-011<br>Login com credenciais inválidas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de credenciais inválidas no login.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-002: O funcionário não conseguirá logar no website</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Inserir o Email válido.<br>
      3. Inserir a senha inválida.<br>
      4. Clicar no botão "Entrar".
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Email: </strong>mthguimaraesbr@gmail.com<br>
      - <strong>Senha: </strong>testeteste
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem de login inválido.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012<br>Cadastro do produto com categorias inválidas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o sistema apresenta uma mensagem de erro após a tentativa de cadastro falhar sem ter selecionado a categoria do produto.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Sandra Matos</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-003: Permitir que o dono da loja cadastre novos produtos no catálogo</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "adicionar produto"<br>
      4. Preencher as informações exceto categoria.
      5. Clicar em "salvar"
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome do produto: </strong>Fone de ouvido Gaga<br>
      - <strong>Preço: </strong>200<br>
      - <strong>Código: </strong>2874<br>
      - <strong>Upload da imagem: </strong>https://http2.mlstatic.com/D_NQ_NP_859748-MLB69334799024_052023-O.webp<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve mostrar uma mensagem de erro.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-013<br>Tentativa de edição de produtos sem preencher pelo menos um campo</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o sistema deve apresentaa uma notificação de erro e não realiza a requisição de edição caso nenhum campo do formulário tenha sido preenchido.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-004: Permitir que o dono da loja edite informações dos produtos.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "editar produto"<br>
      4. Não preencher as informações.
      5. Clicar em "salvar"
      </td>
  </tr>
  <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve mostrar uma mensagem de erro.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-014<br>Tentativa de registro de vendas sem preenchimento do formulário</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o sistema apresenta uma notificação de erro e não insere dados no banco de dados após tentativa de registro de venda sem preenchimento do formulário.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-008: Permitir que o dono da loja registre uma venda.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "vendas" e em "cadastrar nova venda"<br>
      4. Não preencher as informações.
      5. Clicar em "salvar"
      </td>
  </tr>
  <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve mostrar uma mensagem de erro.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-015<br>Tentativa de listar categoria selecionada não existente</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o sistema apresenta a mensagem "Não há produtos cadastrados na categoria" ao selecionar uma categoria não existente.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Sandra Matos</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-007: Filtrar a lista de produtos cadastrados em categorias.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login com sucesso (CT-001)<br>
      3. Clicar em "estoque" e em "categoria"<br>
      4. Selecionar uma categoria não existente.
      </td>
  </tr>
  <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve mostrar uma mensagem de erro.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-016<br>Cadastro do produto com credenciais inválidas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o sistema apresenta uma mensagem de erro após a tentativa de cadastro falhar sem ter se autenticado no website.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Sandra Matos</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-003: Permitir que o dono da loja cadastre novos produtos no catálogo</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o website.<br>
      2. Fazer login sem sucesso (CT-011)<br>
      </td>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve mostrar uma mensagem de erro.</td>
  </tr>
</table>

# Evidências de Testes de Software


## Parte 1 - Testes Unitários
Cada funcionalidade desenvolvida deve será testada utilizando os casos de testes (sucesso e insucesso) criados pelo responsável pela funcionalidade. Todos os testes serão evidenciados.

### Casos de teste de sucesso
<table>
  <tr>
    <th colspan="6" width="1000">CT-001<br>Login com credenciais válidas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve redirecionar o usuário para a página inicial do website após o login bem-sucedido.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">06/04/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo o login corretamente.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/Teste login.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-002<br>Cadastrar novos produtos no catálogo</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve redirecionar o usuário para a página inicial do website com o novo produto adicionado presente.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Julia Berto Rosa</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está inserindo o produto, conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/produto-add-com-sucesso-1 (2).png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/produto-add-com-sucesso-1 (3).png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/produto-add-com-sucesso-1 (1).png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-003<br>Editar informações dos produtos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve redirecionar o usuário para a página inicial do website com as novas informações do produto presentes.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo edição conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-tela-editar.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-004<br>Remover produto</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve redirecionar o usuário para a página inicial do website sem o produto com as informações dos dados de teste presentes.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está removendo os produtos conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-sucesso-remover-produto.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-005<br>Exibir a lista de produtos cadastrados</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir os produtos cadastrados pelo dono da EgitoCell.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está exibindo os produtos no catálogo conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-sucesso-tela-catalogo.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-006<br>Filtrar a lista de produtos cadastrados</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve listar a categoria selecionada.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Sandra Matos </td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Sandra Matos </td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está listando a categoria selecionada.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
<td colspan="6" align="center">
 <img src = "./img/teste-sucesso - tela -estoque.png"/>
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-007<br>Registrar uma venda</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve inserir uma nova venda no banco de dados após preenchimento correto do formulário de registro de venda.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Matheus Guimarães</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está inserindo as vendas registradas, conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/matheusteste2.png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/matheusteste3.png"/></td>
  </tr>
</table>


<table>
  <tr>
    <th colspan="6" width="1000">CT-008<br>Visualizar histórico de venda</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir o histórico de vendas.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está exibindo o histórico de vendas conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-sucesso-historico-vendas.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-009<br>Gerar um relatório de faturamento</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir a tela de faturamento de acordo com as informações preenchidas.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está gerando um relatório de faturamento conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-sucesso-relatorio-faturamento.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-010<br>Cadastrar nova categoria</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir a nova categoria preenchida ao lado.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está cadastrando uma nova categoria conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-sucesso-cadastrar-categoria.png"/></td>
  </tr>
</table>



### Casos de teste de insucesso

<table>
  <tr>
    <th colspan="6" width="1000">CT-011<br>Login com credenciais inválidas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de insucesso</strong></td>
    <td colspan="5">O sistema deve apresentar mensagem de erro após a tentativa de login.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">06/04/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou erro de login.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/Teste login erro.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012<br>Cadastro do produto com categorias inválidas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">o sistema deve apresenta uma mensagem de erro após a tentativa de cadastro falhar sem ter selecionado a categoria do produto.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Julia Berto Rosa</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está mostrando que deve adicionar categoria, conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/erro-adicionar-produto.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-013<br>Tentativa de edição de produtos sem preencher pelo menos um campo</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de insucesso</strong></td>
    <td colspan="5">Este caso de teste verifica se o sistema deve apresenta uma notificação de erro e não realiza a requisição de edição caso nenhum campo do formulário tenha sido preenchido..</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou erro ao editar produto.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-insucesso-tela-editar.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-014<br>Tentativa de registro de vendas sem preenchimento do formulário</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de insucesso</strong></td>
    <td colspan="5">O sistema deve apresentar uma notificação de erro e não inserir dados no banco de dados após tentativa de registro de venda sem preenchimento do formulário.</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou a notificação de erro e não inseriu um registro no baco.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/matheusteste4-failed.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-015<br>Listar categoria selecionada</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de insucesso</strong></td>
    <td colspan="5">O sistema deve apresentar a mensagem "Não há produtos cadastrados na categoria".</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Sandra Matos</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema não retornou dados pois não havia produtos cadastrados na categoria selecionada.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/tela - insucesso-estoque.png"/>
</td>
  </tr>
</table>


## Parte 2 - Testes por pares

### Casos de teste de sucesso

<table>
  <tr>
    <th colspan="6" width="1000">CT-001<br>Login com credenciais válidas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve redirecionar o usuário para a página inicial do website após o login bem-sucedido.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Matheus Nunes Guimarães </td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Ricardo Gomes Vieira </td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">06/04/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo o login corretamente.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
<td colspan="6" align="center">
    <a href="https://drive.google.com/file/d/1qpY1BYkwAUWQqzE1NG8ns8WvvMIz3KqC/view?usp=drive_link">
        <img src="/documentos/img/Teste login.png" alt="Assista ao vídeo" />
    </a>
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-003<br>Editar informações dos produtos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve realizar a edição dos dados do produto após preenchimento correto do formulário.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está realizando a edição de produtos após preencher o formulário corretamente.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="./img/matheus-ricardo-teste1.png" alt="" />
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="./img/matheus-ricardo-teste2.png" alt="" />
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="/documentos/img/tela - sucesso-adicionar-produto.png" alt="" />
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="/documentos/img/matheus-ricardo-teste3.png" alt="" />
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="./img/matheus-ricardo-teste4.png" alt="" />
    </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-004<br> Este caso de teste verifica se é possível remover o produto.</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve redirecionar o usuário para a página inicial do website sem o produto com as informações dos dados de teste presentes.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Sandra Matos</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está removendo os produtos conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="/documentos/img/teste-sucesso-remover-produto.png" alt="" />
    </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-005<br>Exibir a lista de produtos cadastrados</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5"><td>Verificar se é possível exibir a lista de produtos cadastrados.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Sandra Matos</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Julia Berto Rosa</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está exibindo os produtos disponíveis.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="/documentos/img/exibir-produtos.png" alt="" />
    </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-007<br>Este caso de teste verifica se é possível que o dono da loja registre uma venda.</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir a tela de estoque de acordo com as informações preenchidas.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está realizando a venda de acordo com as informações preenchidas.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="/documentos/img/teste-tela-venda.png" alt="" />
    </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-008<br>Este caso de teste verifica se é possível que o dono da loja visualize o histórico de vendas.</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir o histórico de vendas.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está registrando o histórico de vendas de acordo com as informações preenchidas.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="/documentos/img/teste-sucesso-historico-vendas.png" alt="" />
    </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-009<br>Este caso de teste verifica se é possível gerar um relatório de faturamento com base nas vendas registradas.</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir a tela de faturamento de acordo com as informações preenchidas.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">01/06/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está gerando um relatório de faturamento conforme esperado.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="/documentos/img/teste-sucesso-relatorio-faturamento.png" alt="" />
    </td>
  </tr>
</table>






<table>
  <tr>
    <th colspan="6" width="1000">CT-010<br>Cadastrar nova categoria</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve adicionar uma nova categoria "Categoria registrada!".</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Aline Souza </td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Sandra Matos </td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo adicionar categoria corretamente.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
<td colspan="6" align="center">
 <img src = "./img/teste-insucesso-tela-categories-sucess.png"/>
</td>
  </tr>
</table>

### Casos de teste de insucesso

<table>
  <tr>
    <th colspan="6" width="1000">CT-012<br>Cadastro do produto com categorias inválidas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de insucesso</strong></td>
    <td colspan="5">O sistema deve apresentar mensagem de erro após a tentativa de cadastro falhar</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Sandra Matos</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou erro ao não selecionar a categoria.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-insucesso-tela-addproduto.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-016<br>Cadastro do produto sem selecionar uma categoria</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de insucesso</strong></td>
    <td colspan="5">O sistema deve apresentar mensagem de erro após a tentativa de cadastro falhar</td>
  </tr>
    <tr>
    <td><strong>Responsável pelo Teste</strong></td>
    <td width="430">Sandra Matos</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou erro ao não selecionar a categoria.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src = "./img/teste-insucesso-tela-categories.png"/>
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-013<br>Tentativa de edição de produtos sem preencher pelo menos um campo</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar uma notificação de erro e não deve realizar a requisição de edição caso nenhum campo do formulário tenha sido preenchido.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">03/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está apresentação a notificação indicando erro e não está realizando a requisição</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="./img/matheus-ricardo-teste5-failed.png" alt="" />
    </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-014<br>Tentativa de registro de vendas sem preenchimento do formulário</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve mostrar uma mensagem de erro.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Matheus Nunes Guimarães</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Ricardo Gomes Vieira</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">04/05/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está apresentação a notificação indicando erro e não está realizando a requisição</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center">
      <img src="./img/teste-insucesso-tela-venda.png" alt="" />
    </td>
  </tr>
</table>

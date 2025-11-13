# Consultor de Clima e Localização

## 📋 Descrição
Uma aplicação web moderna que permite consultar informações de localização através do CEP e visualizar dados climáticos da região. A aplicação inclui funcionalidades de histórico de consultas e lista de favoritos.

## 🚀 Funcionalidades

### 🔍 Busca por CEP
- Consulta de informações de endereço através do CEP
- Validação automática do formato do CEP
- Formatação automática durante a digitação

### 🌤️ Informações Climáticas
- Temperatura atual e sensação térmica
- Umidade do ar
- Velocidade do vento
- Descrição das condições climáticas
- Ícones representativos do clima

### 📚 Histórico de Consultas
- Armazenamento das últimas 10 consultas
- Visualização de data/hora da consulta
- Possibilidade de consultar novamente itens do histórico
- Remoção individual ou limpeza completa do histórico

### ⭐ Favoritos
- Adição de locais aos favoritos
- Consulta rápida de locais favoritados
- Remoção individual ou limpeza completa dos favoritos

### 📱 Interface Responsiva
- Design adaptável para desktop, tablet e mobile
- Animações suaves e feedback visual
- Tema moderno com gradientes e sombras

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica da aplicação
- **CSS3**: Estilos modernos com flexbox, grid e animações
- **JavaScript ES6+**: Lógica da aplicação e manipulação do DOM
- **Font Awesome**: Ícones vetoriais
- **Local Storage**: Persistência de dados no navegador

## 🌐 APIs Utilizadas

### ViaCEP
- **URL**: `https://viacep.com.br/ws/{cep}/json/`
- **Descrição**: API gratuita para consulta de CEPs brasileiros
- **Uso**: Obtenção de dados de endereço

### OpenWeatherMap (Opcional)
- **URL**: `https://api.openweathermap.org/data/2.5/weather`
- **Descrição**: API para dados meteorológicos
- **Configuração**: Substitua `sua_chave_aqui` pela sua chave da API no arquivo `script.js`
- **Fallback**: Sistema de dados simulados caso a API não esteja configurada

## 📁 Estrutura do Projeto

```
PROJETO FINAL JS/
├── index.html          # Página principal
├── style.css           # Estilos da aplicação
├── script.js           # Lógica JavaScript
└── README.md           # Documentação
```

## 🚀 Como Usar

### 1. Configuração Inicial
1. Abra o arquivo `script.js`
2. Localize a linha `WEATHER_API_KEY: 'sua_chave_aqui'`
3. Substitua `'sua_chave_aqui'` pela sua chave da OpenWeatherMap (opcional)

### 2. Executando a Aplicação
1. Abra o arquivo `index.html` em qualquer navegador moderno
2. Digite um CEP válido no campo de busca
3. Clique em "Buscar" ou pressione Enter

### 3. Exemplos de CEP para Teste
- **01310-100** - Av. Paulista, São Paulo - SP
- **20040-020** - Centro, Rio de Janeiro - RJ
- **30112-000** - Centro, Belo Horizonte - MG
- **80010-000** - Centro, Curitiba - PR

## ⌨️ Atalhos de Teclado

- **Ctrl/Cmd + K**: Focar no campo de busca
- **ESC**: Limpar resultados e focar no campo de busca
- **Enter**: Realizar busca (quando o campo estiver focado)

## 📱 Recursos Mobile

- Interface totalmente responsiva
- Toque otimizado para dispositivos móveis
- Navegação intuitiva
- Carregamento rápido

## 🔧 Personalização

### Cores e Tema
As cores principais podem ser alteradas no arquivo `style.css`:
```css
/* Cores principais */
--primary-color: #667eea;
--secondary-color: #764ba2;
--accent-color: #ff6b6b;
```

### Configurações da API
No arquivo `script.js`, você pode modificar:
- Chave da API do clima
- URLs das APIs
- Quantidade de itens no histórico

## 🐛 Troubleshooting

### Problema: "CEP não encontrado"
**Solução**: Verifique se o CEP está no formato correto (8 dígitos)

### Problema: Dados do clima não aparecem
**Solução**: Configure sua chave da OpenWeatherMap ou use os dados simulados

### Problema: Histórico/Favoritos não salvam
**Solução**: Verifique se o Local Storage está habilitado no navegador

## 📈 Futuras Melhorias

- [ ] Geolocalização automática
- [ ] Previsão do tempo de 5 dias
- [ ] Notificações push
- [ ] Modo escuro/claro
- [ ] Exportação de dados
- [ ] PWA (Progressive Web App)
- [ ] Mapas integrados

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Desenvolvedor

Desenvolvido como projeto final de JavaScript.

---

**Nota**: Esta aplicação utiliza dados de APIs públicas. Para uso em produção, considere implementar tratamento de erros mais robusto e cache de dados.
# CameraApp – Aplicativo de Captura de Fotos com Localização (MVVM + Gluestack UI)

Este projeto implementa um aplicativo React Native usando Expo, dividido em duas telas:  
1. **Tela de visualização e captura da câmera**  
2. **Tela de exibição da lista de fotos capturadas**  

O sistema foi reestruturado utilizando a **arquitetura MVVM**, e a interface foi reescrita usando **Gluestack UI** conforme solicitado.

---

## Funcionalidades

### **1. Tela de Pré-visualização da Câmera**
- Exibe a câmera com `CameraView`.
- Alterna entre câmera **frontal** e **traseira**.
- Captura fotos.
- Armazena as fotos na lista global (ViewModel).
- Obtém localização (latitude e longitude) ao capturar.

### **2. Tela de Lista de Fotos**
- Exibe miniaturas (`Image`) das fotos capturadas.
- Mostra latitude e longitude quando disponíveis.
- Ordena automaticamente por **timestamp** (da mais nova para a mais antiga).
- Navegação para tela de detalhes.

### **3. Tela de Detalhes da Foto**
- Exibe a foto em tamanho grande.
- Exibe localização e data de captura.

---

# Arquitetura – MVVM

A organização do projeto segue a arquitetura **Model–View–ViewModel**, garantindo separação clara de responsabilidades.

```
src
│
├── models/                → Definição dos dados
│     └── MyPhoto.ts
│
├── viewmodels/            → Lógica, estado, permissões e regras de negócio
│     ├── useCameraViewModel.ts
│     └── CameraViewModelContext.tsx
│
├── views/                 → Componentes visuais (sem regra de negócio)
│     ├── CameraPreviewScreen.tsx
│     ├── PhotoDetailScreen.tsx
│     └── PhotoListScreen.tsx
│
├── navigation/            → Configuração das rotas
│     └── index.tsx
│
└── ui/
      └── GluestackShim.tsx  → Adaptação mínima da UI
```

---

# 1. **Model**

### **MyPhoto.ts**
Representa a estrutura da foto armazenada:

```ts
export interface MyPhoto {
  uri: string;
  latitude: number | null;
  longitude: number | null;
  timestamp: number;
}
```

---

# 2. **ViewModel**

Toda a lógica está centralizada em `useCameraViewModel.ts`:

### Contém:
- Estado da câmera (frontal/traseira)
- Permissões da câmera
- Permissões de localização
- Captura de foto
- Obtenção de localização
- Lista global de fotos
- Referência da câmera (cameraRef)

### Não contém:
- Nenhum componente visual  
- Nenhum estilo  
- Nenhuma navegação  
- Nenhum elemento de UI  

---

# 3. **View**

Telas dentro de `src/views/`:

### **✔ CameraPreviewScreen**
Exibe:
- CameraView
- Botões de:
  - Alternar câmera
  - Capturar foto
  - Abrir lista de fotos

Usa somente UI do Gluestack:
- `Box`
- `Button`
- `HStack`
- `Text`

---

### **✔ PhotoListScreen**

Exibe:
- Lista de fotos via `FlatListWrapper` do Gluestack ou adaptação simples
- Miniaturas
- Coordenadas
- Botão para abrir câmera

---

### **✔ PhotoDetailScreen**
Exibe:
- Foto em tamanho grande
- Latitude / longitude
- Data formatada
- Botão "voltar"

---

# Navegação

O app utiliza React Navigation (`@react-navigation/native`).

Rotas definidas em:

```
src/navigation/index.tsx
```

Telas registradas:
- `Camera`
- `PhotoList`
- `PhotoDetail`

---

# Interface com Gluestack UI

Todas as interfaces das telas foram reescritas com:

- `Box`
- `Text`
- `Button`
- `VStack`
- `HStack`
- `Image`
- `ScrollView / FlatListWrapper`

A UI está limpa, responsiva, organizada e coerente com a biblioteca.

---

# Estrutura Final do Projeto

```
CameraApp/
│
├── assets/
│
├── node_modules/
│
├── src/
│   ├── models/
│   │     └── MyPhoto.ts
│   │
│   ├── navigation/
│   │     └── index.tsx
│   │
│   ├── ui/
│   │     └── GluestackShim.tsx
│   │
│   ├── viewmodels/
│   │     ├── CameraViewModelContext.tsx
│   │     └── useCameraViewModel.ts
│   │
│   └── views/
│         ├── CameraPreviewScreen.tsx
│         ├── PhotoDetailScreen.tsx
│         └── PhotoListScreen.tsx
│
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

---

# Como Rodar o Projeto

### 1. Instalar dependências
```
npm install
```

### 2. Executar no modo tunnel
```
npx expo start --tunnel
```

### 3. Abrir no dispositivo ou emulador
- Expo Go QR Code  
- Emulador Android Studio  
- Emulador iOS (Mac)

---

# Requisitos Atendidos

| Requisito | Atendido |
|----------|----------|
| Duas telas separadas | ✔ |
| Captura via CameraView | ✔ |
| Localização integrada | ✔ |
| Lista com miniaturas | ✔ |
| Ordenação por data | ✔ |
| Navegação entre telas | ✔ |
| Implementação MVVM | ✔ |
| Interface refeita com Gluestack UI | ✔ |
| Sem regras de negócio na View | ✔ |
| ViewModel centralizado | ✔ |

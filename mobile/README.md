# JW Personal Trainer — front

Prévia Android do front em React Native, Expo e TypeScript, baseada nas telas do [Figma](https://www.figma.com/design/P3JMfmRBysHSo7EcwsQ8rn/JW-personal-trainer?node-id=0-1). O código Java do backend, o banco, o Maven e o Docker não são alterados.

## Testar

1. Abra o aplicativo e escolha **Aluno** ou **Admin**.
2. Use **Login**, informe um e-mail com formato válido e uma senha preenchida. É uma sessão local de demonstração, sem autenticação no servidor.
3. Ou use **Cadastre-se** para experimentar nome, e-mail, senha, confirmação, validações e criação do perfil local.

## Fluxos

- Aluno: home por categoria; planos e exercícios; conclusão e progresso; detalhes; favoritos; busca, sugestões e histórico; perfil e edição; evolução; desafios; suporte; preferências; mensagens locais; acesso ao agendamento existente.
- Instrutor: navegação própria; alunos; cadastro local; planos por semana e dia; edição de séries, repetições, tempo e observações; criação de posts e exercícios com mídia local; perfil; disponibilidade e acesso a planos.
- Android: botão voltar; áreas seguras; teclado; seletor de arquivos do sistema; persistência local da prévia; compartilhamento pelo sistema.

As imagens ficam em `assets/figma` e os ícones SVG originais em `src/frontend/assets.ts`, sem URLs temporárias do Figma em tempo de execução. As fontes também são empacotadas localmente.

## Limites da prévia

Google, recuperação real de senha, envio de mensagens, notificações, biometria, backup em nuvem, pagamentos e sincronização precisam dos respectivos serviços. As telas deixam esse limite explícito ao usar essas ações. Não há chamadas novas ao backend.

O Figma fornece imagens de exercícios. Um vídeo só é aberto quando há uma URL válida cadastrada pelo instrutor; os exemplos sem vídeo mostram instruções de execução. Posts e arquivos selecionados ficam no aparelho. As informações de contato e medições são exemplos do protótipo.

As opções de Financeiro/Disponibilidade que não possuem tela detalhada no Figma usam os mesmos elementos visuais do front. Não realizam cobranças ou alterações na agenda do servidor.

## Desenvolvimento

```sh
cd mobile
npm ci
npm run typecheck
npm test -- --watch=false
npm run web
```

## APK independente do Metro

```sh
npx expo prebuild --platform android --no-install
cd android
./gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a,armeabi-v7a -Pandroid.enableMinifyInReleaseBuilds=false
```

No Windows, use `./gradlew.bat`. É necessário o SDK Android, Java 17 e acesso aos repositórios de dependências. O APK de teste usa a assinatura de desenvolvimento gerada pelo template; não é uma versão para publicação em loja.

O fluxo `APK de testes do front` no GitHub Actions executa as verificações e disponibiliza o artefato `JW-Personal-Trainer-APK`. O APK inclui o bundle JavaScript e pode ser instalado sem Expo Go ou servidor de desenvolvimento.

`plugins/withLocalPreview.js` gera a ponte Android para preferências locais e seleção de mídia. Os arquivos nativos gerados em `android/` não são versionados.

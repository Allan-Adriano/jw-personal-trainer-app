// Regras do formulário de cadastro. Enquanto o backend não estiver conectado,
// o app valida aqui e usa alguns e-mails de demonstração para simular o aviso
// "O e-mail já está cadastrado" do AuthService.cadastrar.

// Mesmo padrão de e-mail usado na tela de Login.
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MIN_PASSWORD_LENGTH = 6;

export const demoRegisteredEmails = [
  "aluno@example.com",
  "personal@example.com",
];

export type SignUpInput = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

// Devolve a mensagem do primeiro problema encontrado, ou null se estiver tudo
// certo. O e-mail repetido é checado por último, como se fosse a resposta do
// serviço de cadastro.
export function validateSignUp(
  input: SignUpInput,
  registeredEmails: string[],
): string | null {
  if (input.name.trim().length < 3) {
    return "Erro: informe seu nome.";
  }
  if (!EMAIL_PATTERN.test(input.email.trim())) {
    return "Erro: informe um e-mail válido.";
  }
  if (input.password.length < MIN_PASSWORD_LENGTH) {
    return `Erro: a senha deve ter pelo menos ${MIN_PASSWORD_LENGTH} caracteres.`;
  }
  if (input.confirmPassword !== input.password) {
    return "Erro: as senhas não conferem.";
  }
  const email = normalizeEmail(input.email);
  if (registeredEmails.some((item) => normalizeEmail(item) === email)) {
    return "Erro: o e-mail já está cadastrado.";
  }
  return null;
}

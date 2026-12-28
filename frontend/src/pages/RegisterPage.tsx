import { Component as RegisterCard } from '@/components/ui/register-card';

export default function RegisterPage() {
  return (
    <RegisterCard
      onSubmit={async () => {
        throw new Error('A autenticação ainda não foi conectada ao backend.');
      }}
    />
  );
}

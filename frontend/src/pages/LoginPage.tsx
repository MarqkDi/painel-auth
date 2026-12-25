import { Component as SignInCard } from '@/components/ui/sign-in-card-2';

export default function LoginPage() {
  return (
    <SignInCard
      onSubmit={async () => {
        throw new Error('A autenticação ainda não foi conectada ao backend.');
      }}
    />
  );
}

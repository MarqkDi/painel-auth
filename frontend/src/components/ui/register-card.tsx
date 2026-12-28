import { useState, type ComponentProps, type FormEvent, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';

import { cn } from '@/lib/utils';

type Credentials = {
  username: string;
  email: string;
  password: string;
};

type RegisterCardProps = {
  onSubmit: (credentials: Credentials) => Promise<void>;
};

function Input({ className, type, ...props }: ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-10 w-full min-w-0 rounded-lg border bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        'focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]',
        'aria-invalid:ring-destructive/20 aria-invalid:border-destructive',
        className,
      )}
      {...props}
    />
  );
}

export function Component({ onSubmit }: RegisterCardProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState<
    'username' | 'email' | 'password' | 'confirmPassword' | null
  >(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [8, -8]);
  const rotateY = useTransform(mouseX, [-300, 300], [-8, 8]);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - bounds.left - bounds.width / 2);
    mouseY.set(event.clientY - bounds.top - bounds.height / 2);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage(null);

    if (password !== confirmPassword) {
      setErrorMessage('As senhas não coincidem.');
      return;
    }

    setIsLoading(true);

    try {
      await onSubmit({ username, email, password });
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Não foi possível entrar. Tente novamente.',
      );
    } finally {
      setIsLoading(false);
    }
  }

  const cardEntrance = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0 };

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black px-4 py-10 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-purple-500/35 via-purple-950/60 to-black"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[55vh] w-[100vh] -translate-x-1/2 rounded-b-full bg-purple-400/20 blur-[80px]"
      />
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-20vh] left-1/2 h-[70vh] w-[70vh] -translate-x-1/2 rounded-full bg-purple-500/20 blur-[80px]"
          animate={{ opacity: [0.2, 0.4, 0.2], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={cardEntrance}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 w-full max-w-sm"
        style={{ perspective: 1400 }}
      >
        <motion.div
          className="relative rounded-2xl"
          style={{
            rotateX: shouldReduceMotion ? 0 : rotateX,
            rotateY: shouldReduceMotion ? 0 : rotateY,
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-purple-300/50 via-white/5 to-purple-500/30 opacity-70 blur-sm"
          />

          <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/85 p-7 shadow-2xl shadow-purple-950/40 backdrop-blur-xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.035]"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, white 0.5px, transparent 0.5px), linear-gradient(45deg, white 0.5px, transparent 0.5px)',
                backgroundSize: '30px 30px',
              }}
            />

            <div className="relative mb-7 text-center">
              <motion.div
                initial={shouldReduceMotion ? false : { scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', duration: 0.7 }}
                className="mx-auto mb-4 flex size-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg font-bold"
                aria-hidden="true"
              >
                M
              </motion.div>
              <h1 className="text-xl font-semibold tracking-tight">
                Seja Bem-vindo(a)
              </h1>
              <p className="mt-1 text-sm text-white/60">
                Crie a sua conta para continuar. Se você já tem uma conta, faça login.
              </p>
            </div>

            <form className="relative space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label
                  htmlFor="register-username"
                  className="text-sm font-medium text-white/80"
                >
                  Nome de usuário
                </label>
                <div
                  className={cn(
                    'relative rounded-lg transition-transform',
                    focusedInput === 'username' && 'z-10',
                  )}
                >
                  <User
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 transition-colors',
                      focusedInput === 'username' ? 'text-white' : 'text-white/40',
                    )}
                  />
                  <Input
                    id="register-username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Digite seu nome de usuário"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    onFocus={() => setFocusedInput('username')}
                    onBlur={() => setFocusedInput(null)}
                    className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/35 focus-visible:border-white/30 focus-visible:ring-white/20"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="register-email"
                  className="text-sm font-medium text-white/80"
                >
                  E-mail
                </label>
                <div
                  className={cn(
                    'relative rounded-lg transition-transform',
                    focusedInput === 'email' && 'z-10',
                  )}
                >
                  <Mail
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 transition-colors',
                      focusedInput === 'email' ? 'text-white' : 'text-white/40',
                    )}
                  />
                  <Input
                    id="register-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="voce@exemplo.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    onFocus={() => setFocusedInput('email')}
                    onBlur={() => setFocusedInput(null)}
                    className="border-white/10 bg-white/5 pl-10 text-white placeholder:text-white/35 focus-visible:border-white/30 focus-visible:ring-white/20"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="register-password"
                  className="text-sm font-medium text-white/80"
                >
                  Senha
                </label>
                <div
                  className={cn(
                    'relative rounded-lg transition-transform',
                    focusedInput === 'password' && 'z-10',
                  )}
                >
                  <Lock
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 transition-colors',
                      focusedInput === 'password'
                        ? 'text-white'
                        : 'text-white/40',
                    )}
                  />
                  <Input
                    id="register-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Digite sua senha"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    onFocus={() => setFocusedInput('password')}
                    onBlur={() => setFocusedInput(null)}
                    className="border-white/10 bg-white/5 pl-10 pr-12 text-white placeholder:text-white/35 focus-visible:border-white/30 focus-visible:ring-white/20"
                    required
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="size-4" />
                    ) : (
                      <Eye aria-hidden="true" className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="register-confirm-password"
                  className="text-sm font-medium text-white/80"
                >
                  Confirmar senha
                </label>
                <div
                  className={cn(
                    'relative rounded-lg transition-transform',
                    focusedInput === 'confirmPassword' && 'z-10',
                  )}
                >
                  <Lock
                    aria-hidden="true"
                    className={cn(
                      'pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 transition-colors',
                      focusedInput === 'confirmPassword'
                        ? 'text-white'
                        : 'text-white/40',
                    )}
                  />
                  <Input
                    id="register-confirm-password"
                    name="confirmPassword"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    placeholder="Digite sua senha novamente"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    onFocus={() => setFocusedInput('confirmPassword')}
                    onBlur={() => setFocusedInput(null)}
                    className="border-white/10 bg-white/5 pl-10 pr-12 text-white placeholder:text-white/35 focus-visible:border-white/30 focus-visible:ring-white/20"
                    required
                  />
                  <button
                    type="button"
                    aria-label={
                      showPassword
                        ? 'Ocultar senha de confirmação'
                        : 'Mostrar senha de confirmação'
                    }
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((visible) => !visible)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="size-4" />
                    ) : (
                      <Eye aria-hidden="true" className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200"
                >
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="group relative mt-2 flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-white px-4 text-sm font-semibold text-black transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-60"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isLoading ? (
                    <motion.span
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="size-4 animate-spin rounded-full border-2 border-black/70 border-t-transparent"
                      aria-label="Entrando"
                    />
                  ) : (
                    <motion.span
                      key="submit"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2"
                    >
                      Entrar
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-1"
                      />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <p className="pt-2 text-center text-sm text-white/60">
                Já tem uma conta?{' '}
                <a
                  href="/login.html"
                  className="font-medium text-white underline-offset-4 hover:underline"
                >
                  Faça login
                </a>
              </p>
            </form>
          </section>
        </motion.div>
      </motion.div>
    </main>
  );
}

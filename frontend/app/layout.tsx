import { Public_Sans } from 'next/font/google';
import localFont from 'next/font/local';
import { headers } from 'next/headers';
import { ThemeProvider } from '@/components/app/theme-provider';
import { ThemeToggle } from '@/components/app/theme-toggle';
import { cn } from '@/lib/shadcn/utils';
import { getAppConfig, getStyles } from '@/lib/utils';
import '../styles/globals.css';

const publicSans = Public_Sans({
  variable: '--font-public-sans',
  subsets: ['latin'],
  display: 'swap',
});

const commitMono = localFont({
  display: 'swap',
  variable: '--font-commit-mono',
  src: [
    {
      path: '../fonts/CommitMono-400-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/CommitMono-700-Regular.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../fonts/CommitMono-400-Italic.otf',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../fonts/CommitMono-700-Italic.otf',
      weight: '700',
      style: 'italic',
    },
  ],
});

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const hdrs = await headers();
  const appConfig = await getAppConfig(hdrs);
  const styles = getStyles(appConfig);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        publicSans.variable,
        commitMono.variable,
        'font-sans antialiased'
      )}
    >
      <head>
        {styles && <style>{styles}</style>}
        <title>NewCareLeah | Healthcare Intake</title>
        <meta
          name="description"
          content="Complete your healthcare intake with Leah, your conversational AI intake assistant."
        />
      </head>

      <body className="min-h-dvh overflow-x-hidden bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <header
            className="fixed inset-x-0 top-0 border-b border-violet-200/60 bg-white/90 backdrop-blur-xl dark:border-violet-300/10 dark:bg-[#111018]/90"
            style={{
              height:
                'calc(var(--app-top-strip-height) + env(safe-area-inset-top))',
              paddingTop: 'env(safe-area-inset-top)',
              zIndex: 'var(--app-z-header)',
            }}
          >
            <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-violet-200/70 bg-[#170a29] dark:border-violet-300/15">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/NewCareLeah.png"
                    alt=""
                    width={40}
                    height={40}
                    className="size-full object-contain"
                  />
                </div>

                <span className="truncate text-base font-semibold tracking-tight sm:text-lg">
                  NewCare<span className="text-violet-600 dark:text-violet-300">Leah</span>
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-4">
                <span className="hidden text-sm text-muted-foreground sm:block">
                  Healthcare intake
                </span>

                <ThemeToggle className="rounded-full border border-violet-200/70 bg-violet-50 text-violet-700 transition-colors hover:bg-violet-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-500 dark:border-violet-300/15 dark:bg-violet-400/10 dark:text-violet-200 dark:hover:bg-violet-400/20" />
              </div>
            </div>
          </header>

          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
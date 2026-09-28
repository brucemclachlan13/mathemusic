import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { I18nProvider } from './I18nProvider';
import { useTranslation } from './useTranslation';
import { AVAILABLE_LANGUAGES } from './languages';
import { en } from './locales/en';
import { af } from './locales/af';

function Consumer() {
  const { t, lang, setLang } = useTranslation();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="play-label">{t.transport.play}</span>
      <button type="button" onClick={() => setLang('af')}>
        switch to af
      </button>
    </div>
  );
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = 'en';
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('I18nProvider', () => {
  it('switching language via context updates rendered text asynchronously', async () => {
    const user = userEvent.setup();
    render(
      <I18nProvider>
        <Consumer />
      </I18nProvider>,
    );

    expect(screen.getByTestId('play-label')).toHaveTextContent(en.transport.play);

    await user.click(screen.getByRole('button', { name: 'switch to af' }));

    expect(await screen.findByTestId('play-label')).toHaveTextContent(af.transport.play);
  });

  it('sets document.documentElement.lang after switching', async () => {
    const user = userEvent.setup();
    render(
      <I18nProvider>
        <Consumer />
      </I18nProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'switch to af' }));

    await waitFor(() => expect(document.documentElement.lang).toBe('af'));
  });

  it('persists the choice to storage', async () => {
    const user = userEvent.setup();
    render(
      <I18nProvider>
        <Consumer />
      </I18nProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'switch to af' }));

    await waitFor(() => expect(window.localStorage.getItem('mathemusic.lang.v1')).toBe('af'));
  });

  it('does not set document.documentElement.lang to a non-English language before its bundle has loaded', async () => {
    // Simulates a returning user whose stored preference is Afrikaans: `lang` state
    // resolves to 'af' synchronously on mount, but the af.ts bundle is a dynamic
    // import and can't have resolved yet at this point.
    window.localStorage.setItem('mathemusic.lang.v1', 'af');

    render(
      <I18nProvider>
        <Consumer />
      </I18nProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('af');
    expect(screen.getByTestId('play-label')).toHaveTextContent(en.transport.play);
    // <html lang> must not claim Afrikaans while English text is still on screen.
    expect(document.documentElement.lang).not.toBe('af');

    await waitFor(() => expect(screen.getByTestId('play-label')).toHaveTextContent(af.transport.play));
    expect(document.documentElement.lang).toBe('af');
  });

  it('reverts to the previous language when load() fails, instead of leaving a broken state', async () => {
    const afEntry = AVAILABLE_LANGUAGES.find((l) => l.code === 'af')!;
    const loadSpy = vi.spyOn(afEntry, 'load').mockRejectedValueOnce(new Error('network failure'));

    const user = userEvent.setup();
    render(
      <I18nProvider>
        <Consumer />
      </I18nProvider>,
    );

    await user.click(screen.getByRole('button', { name: 'switch to af' }));

    await waitFor(() => expect(screen.getByTestId('lang')).toHaveTextContent('en'));
    expect(screen.getByTestId('play-label')).toHaveTextContent(en.transport.play);
    expect(document.documentElement.lang).toBe('en');

    loadSpy.mockRestore();
  });
});

describe('useTranslation outside any provider', () => {
  it('still returns working English translations from the default context value', () => {
    render(<Consumer />);

    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    expect(screen.getByTestId('play-label')).toHaveTextContent(en.transport.play);
  });
});

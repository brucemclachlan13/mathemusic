import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { LanguageSelector } from './LanguageSelector';
import { renderWithI18n } from '../test/renderWithI18n';
import { AVAILABLE_LANGUAGES } from '../i18n/languages';
import { useTranslation } from '../i18n/useTranslation';
import { en } from '../i18n/locales/en';
import { af } from '../i18n/locales/af';

function PlayLabel() {
  const { t } = useTranslation();
  return <span data-testid="play-label">{t.transport.play}</span>;
}

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  window.localStorage.clear();
});

describe('LanguageSelector', () => {
  it('has an accessible name', () => {
    renderWithI18n(<LanguageSelector />);
    expect(screen.getByRole('combobox', { name: en.language.selectorLabel })).toBeInTheDocument();
  });

  it('renders one option per registered language with the native name as visible text', () => {
    renderWithI18n(<LanguageSelector />);
    const select = screen.getByRole('combobox');

    expect(select.querySelectorAll('option')).toHaveLength(AVAILABLE_LANGUAGES.length);
    for (const language of AVAILABLE_LANGUAGES) {
      expect(screen.getByRole('option', { name: language.nativeName })).toHaveValue(language.code);
    }
  });

  it('value reflects the active language', () => {
    renderWithI18n(<LanguageSelector />, { lang: 'af' });
    expect(screen.getByRole('combobox')).toHaveValue('af');
  });

  it('selecting a different option actually changes the rendered language', async () => {
    const user = userEvent.setup();
    renderWithI18n(
      <>
        <LanguageSelector />
        <PlayLabel />
      </>,
    );

    expect(screen.getByTestId('play-label')).toHaveTextContent(en.transport.play);

    await user.selectOptions(screen.getByRole('combobox'), 'af');

    expect(await screen.findByTestId('play-label')).toHaveTextContent(af.transport.play);
    await waitFor(() => expect(screen.getByRole('combobox')).toHaveValue('af'));
  });
});

export type AppLanguage = 'en' | 'hi' | 'bn';

export interface LanguageOption {
  code: AppLanguage;
  nativeLabel: string;
  shortLabel: string;
  bookingName: 'English' | 'Hindi' | 'Bengali';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', shortLabel: 'EN', bookingName: 'English' },
  { code: 'hi', nativeLabel: 'हिंदी', shortLabel: 'हिं', bookingName: 'Hindi' },
  { code: 'bn', nativeLabel: 'বাংলা', shortLabel: 'বাং', bookingName: 'Bengali' },
];

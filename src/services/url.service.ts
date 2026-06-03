import { nanoid } from 'nanoid';
import { saveUrl, fetchUrl, incrementClickCount } from '../repositories/url.repository';
import { CONSTANT } from '../constants/app.constants';
import { UrlItem } from '../types/url.types';

export async function createShortUrl(
  longUrl: string
): Promise<string> {
  try {
    const shortCode = nanoid(CONSTANT.URL.SHORT_CODE_LENGTH);

    await saveUrl(shortCode, longUrl);

    return shortCode;
  } catch (error) {
    console.error('Failed to create short URL', error);
    throw error;
  }
}

export async function fetchLongUrl(
  code: string
): Promise<UrlItem | undefined> {
  try {
    const result = await fetchUrl(code);

    return result.Item as UrlItem | undefined;
  } catch (error) {
    console.error(`Failed to fetch URL for code: ${code}`, error);
    throw error;
  }
}

export async function incrementUrlClickCount(
  code: string
): Promise<void> {
  try {
    await incrementClickCount(code);
  } catch (error) {
    console.error(`Failed to fetch URL for code: ${code}`, error);
    throw error;
  }
}

import { nanoid } from 'nanoid';
import { saveUrl } from '../repositories/url.repository';
import { CONSTANT } from '../constants/app.constants';

export async function createShortUrl(
  longUrl: string
) {
  const shortCode = nanoid(CONSTANT.URL.SHORT_CODE_LENGTH);

  await saveUrl(
    shortCode,
    longUrl
  );

  return shortCode;
}

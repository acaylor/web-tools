import { AES, RC4, Rabbit, SHA3, TripleDES, Utf8 } from 'crypto-es';
import { describe, expect, it } from 'vitest';

// Fixtures were generated with crypto-js 4.2.0, which these tools used before
// moving to crypto-es. They guard against a crypto-es upgrade changing KDF
// defaults or algorithms, which would break decryption of existing ciphertexts.
const plaintext = 'Lorem ipsum dolor sit amet, 你好 🦄';
const secret = 'my secret key';

const fixtures = [
  { name: 'AES', algo: AES, ciphertext: 'U2FsdGVkX19zqatBQy+ap/pZth4BWfGqt+YzuzyaymRLe1KRT+yfaU/7gHxctnKVr4UEJGSDF2iFyJxpN10qWw==' },
  { name: 'TripleDES', algo: TripleDES, ciphertext: 'U2FsdGVkX18y4GJ2eL8OqxijVKAPkDkWM0XqRdLchB0933hm8anYDUE63x8u/++Ff1+vUxvFajM=' },
  { name: 'Rabbit', algo: Rabbit, ciphertext: 'U2FsdGVkX19kdkm5d75fDFlcbRP5njKsBejA6P71LBY1vvuj/ETyMo79xBBC5Ub8eZOL+sRqXA==' },
  { name: 'RC4', algo: RC4, ciphertext: 'U2FsdGVkX1+77ZTitIXGLpzCiAR4Ciczl6XzITUtlp3fRlcG676QMWr3zPTiZ1fQplVYxmTMvg==' },
];

describe('crypto-es compatibility with crypto-js', () => {
  it.each(fixtures)('decrypts $name ciphertext created by crypto-js', ({ algo, ciphertext }) => {
    expect(algo.decrypt(ciphertext, secret).toString(Utf8)).toBe(plaintext);
  });

  it('keeps SHA3 as pre-standard Keccak-512', () => {
    expect(SHA3('hello').toString()).toBe('52fa80662e64c128f8389c9ea6c73d4c02368004bf4463491900d11aaadca39d47de1b01361f207c512cfa79f0f92c3395c67ff7928e3f5ce3e3c852b392f976');
  });
});

import { authenticator } from 'otplib';

// Setup
const accountName = 'Abraham Olagunju';
const issuer = 'PictorNG';
const secret = 'ME7G4TKIGBCTQNABNIXQSB2IFRWVSQZNNQYUCXDJNFNRAK2UEIRQ'; // authenticator.generateSecret(32);

const keyUri = authenticator.keyuri(accountName, issuer, secret);
const token = '229176'; // authenticator.generate(secret);
const isValid = authenticator.check(token, secret);
console.log(
  JSON.stringify(
    { secret, token, keyUri, accountName, issuer, isValid },
    null,
    2
  )
);
